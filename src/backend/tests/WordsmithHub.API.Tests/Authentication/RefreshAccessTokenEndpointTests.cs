using System.IdentityModel.Tokens.Jwt;
using System.Net;
using System.Net.Http.Json;
using System.Net.Http.Headers;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http.Metadata;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.Routing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using WordsmithHub.Infrastructure.Authentication.RefreshToken;
using WordsmithHub.Infrastructure.IdentityDatabase;
using WordsmithHub.Infrastructure.MainDatabase;

namespace WordsmithHub.API.Tests.Authentication;

public class AuthenticationWebApplicationFactory() : TestWebApplicationFactory("")
{
    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        base.ConfigureWebHost(builder);
        builder.ConfigureAppConfiguration((_, configuration) =>
            configuration.AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["Jwt:Issuer"] = "test-issuer",
                ["Jwt:Audience"] = "test-audience",
                ["Jwt:AccessTokenSeconds"] = "600"
            }));
        builder.ConfigureServices(services =>
        {
            services.PostConfigure<AuthenticationOptions>(options =>
            {
                options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
                options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
                options.DefaultScheme = JwtBearerDefaults.AuthenticationScheme;
            });
        });
    }
}

public class RefreshAccessTokenEndpointTests(
    AuthenticationWebApplicationFactory factory, ITestContextAccessor testContextAccessor)
    : IClassFixture<AuthenticationWebApplicationFactory>
{
    private const string Password = "SecurePassword123!";
    private readonly HttpClient _client = factory.CreateClient();
    private readonly CancellationToken _cancellationToken = testContextAccessor.Current.CancellationToken;

    private static string Cookie(HttpResponseMessage response, string name) =>
        response.Headers.GetValues("Set-Cookie").Single(value => value.StartsWith($"{name}=")).Split(';')[0];

    private static string CookieValue(string cookie) =>
        Uri.UnescapeDataString(cookie[(cookie.IndexOf('=') + 1)..]);

    private async Task<HttpResponseMessage> RefreshWithCookie(string? token)
    {
        using var request = new HttpRequestMessage(HttpMethod.Post, "/auth/refresh");
        if (token != null)
            request.Headers.Add("Cookie", $"wshRefreshToken={Uri.EscapeDataString(token)}");
        return await _client.SendAsync(request, _cancellationToken);
    }

    [Theory]
    [InlineData("/auth/login")]
    [InlineData("/auth/refresh")]
    public void AuthEndpoints_DescribeNoContentSuccess(string path)
    {
        var source = factory.Services.GetRequiredService<EndpointDataSource>();
        var endpoint = source.Endpoints.OfType<RouteEndpoint>()
            .Single(candidate => candidate.RoutePattern.RawText == path);
        var responses = endpoint.Metadata.GetOrderedMetadata<IProducesResponseTypeMetadata>();
        Assert.Contains(responses, response => response.StatusCode == 204);
        Assert.DoesNotContain(responses, response => response.StatusCode == 200);
    }

    [Fact]
    public async Task LoginToken_CanRefreshAccessToken()
    {
        using var scope = factory.Services.CreateScope();
        var users = scope.ServiceProvider.GetRequiredService<UserManager<AppUser>>();
        var email = $"{Guid.NewGuid()}@example.test";
        var user = new AppUser { UserName = email, Email = email };
        Assert.True((await users.CreateAsync(user, Password)).Succeeded);

        var login = await _client.PostAsJsonAsync("/auth/login", new { email, password = Password }, _cancellationToken);
        Assert.Equal(HttpStatusCode.NoContent, login.StatusCode);
        Assert.Empty(await login.Content.ReadAsStringAsync(_cancellationToken));
        Assert.Equal("no-store", login.Headers.CacheControl?.ToString());
        var refreshToken = CookieValue(Cookie(login, "wshRefreshToken"));
        var accessToken = CookieValue(Cookie(login, "wshAccessToken"));

        var db = scope.ServiceProvider.GetRequiredService<MainDbContext>();
        var tokenService = scope.ServiceProvider.GetRequiredService<IRefreshTokenService>();
        var storedToken = await db.RefreshTokens.AsNoTracking().SingleAsync(
            x => x.HashedToken == tokenService.HashRefreshToken(refreshToken), _cancellationToken);
        Assert.Equal(Guid.Parse(user.Id), storedToken.UserId);
        Assert.NotEqual(refreshToken, storedToken.HashedToken);

        using var noCookieClient = factory.CreateClient(new WebApplicationFactoryClientOptions { HandleCookies = false });
        var bodyOnly = await noCookieClient.PostAsJsonAsync("/auth/refresh", new { refreshToken }, _cancellationToken);
        Assert.Equal(HttpStatusCode.Unauthorized, bodyOnly.StatusCode);

        var response = await RefreshWithCookie(refreshToken);
        Assert.Equal(HttpStatusCode.NoContent, response.StatusCode);
        Assert.Empty(await response.Content.ReadAsStringAsync(_cancellationToken));
        Assert.Equal("no-store", response.Headers.CacheControl?.ToString());
        var refreshedToken = CookieValue(Cookie(response, "wshAccessToken"));
        var jwtHandler = new JwtSecurityTokenHandler();
        var originalJwt = jwtHandler.ReadJwtToken(accessToken);
        var refreshedJwt = jwtHandler.ReadJwtToken(refreshedToken);
        Assert.Equal(user.Id, refreshedJwt.Subject);
        Assert.NotEqual(originalJwt.Id, refreshedJwt.Id);
    }

    [Theory]
    [InlineData("unknown")]
    [InlineData("expired")]
    [InlineData("revoked")]
    [InlineData("orphaned")]
    public async Task Refresh_RejectsInvalidTokens(string state)
    {
        using var scope = factory.Services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<MainDbContext>();
        var tokenService = scope.ServiceProvider.GetRequiredService<IRefreshTokenService>();
        var token = tokenService.GenerateRefreshToken();
        if (state != "unknown")
        {
            var userId = Guid.NewGuid();
            if (state != "orphaned")
            {
                var users = scope.ServiceProvider.GetRequiredService<UserManager<AppUser>>();
                var email = $"{Guid.NewGuid()}@example.test";
                var user = new AppUser { Id = userId.ToString(), UserName = email, Email = email };
                Assert.True((await users.CreateAsync(user, Password)).Succeeded);
            }

            db.RefreshTokens.Add(new RefreshToken
            {
                Id = Guid.NewGuid(),
                UserId = userId,
                HashedToken = tokenService.HashRefreshToken(token),
                CreatedAt = DateTimeOffset.UtcNow.AddDays(-1),
                ExpiresAt = state == "expired" ? DateTimeOffset.UtcNow.AddSeconds(-1) : DateTimeOffset.UtcNow.AddDays(1),
                RevokedAt = state == "revoked" ? DateTimeOffset.UtcNow : null
            });
            await db.SaveChangesAsync(_cancellationToken);
        }

        var response = await RefreshWithCookie(token);
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
        if (state == "expired")
        {
            var storedToken = await db.RefreshTokens.AsNoTracking().SingleAsync(
                x => x.HashedToken == tokenService.HashRefreshToken(token), _cancellationToken);
            Assert.NotNull(storedToken.RevokedAt);
        }
    }

    [Theory]
    [InlineData("")]
    [InlineData(null)]
    public async Task Refresh_RejectsMissingToken(string? token)
    {
        var response = await RefreshWithCookie(token);
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task Refresh_RejectsOversizedToken()
    {
        var response = await RefreshWithCookie(new string('a', 501));
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task Cleanup_RevokesExpiredTokensWithoutChangingActiveTokens()
    {
        using var scope = factory.Services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<MainDbContext>();
        var repository = scope.ServiceProvider.GetRequiredService<IRefreshTokenRepository>();
        var now = DateTimeOffset.UtcNow;
        var expiredId = Guid.NewGuid();
        var activeId = Guid.NewGuid();
        db.RefreshTokens.AddRange(
            new RefreshToken
            {
                Id = expiredId, UserId = Guid.NewGuid(), HashedToken = Guid.NewGuid().ToString(),
                CreatedAt = now.AddDays(-1), ExpiresAt = now.AddSeconds(-1)
            },
            new RefreshToken
            {
                Id = activeId, UserId = Guid.NewGuid(), HashedToken = Guid.NewGuid().ToString(),
                CreatedAt = now.AddDays(-1), ExpiresAt = now.AddDays(1)
            });
        await db.SaveChangesAsync(_cancellationToken);

        await repository.RevokeExpiredAsync(now, _cancellationToken);

        Assert.NotNull((await db.RefreshTokens.SingleAsync(x => x.Id == expiredId, _cancellationToken)).RevokedAt);
        Assert.Null((await db.RefreshTokens.SingleAsync(x => x.Id == activeId, _cancellationToken)).RevokedAt);
    }

    [Fact]
    public async Task CookieLogin_AuthenticatesRefreshesAndRevokesOnLogout()
    {
        using var scope = factory.Services.CreateScope();
        var users = scope.ServiceProvider.GetRequiredService<UserManager<AppUser>>();
        var roles = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole>>();
        if (!await roles.RoleExistsAsync("user"))
            Assert.True((await roles.CreateAsync(new IdentityRole("user"))).Succeeded);
        var email = $"{Guid.NewGuid()}@example.test";
        var user = new AppUser { UserName = email, Email = email };
        Assert.True((await users.CreateAsync(user, Password)).Succeeded);
        Assert.True((await users.AddToRoleAsync(user, "user")).Succeeded);

        var login = await _client.PostAsJsonAsync("/auth/login", new { email, password = Password }, _cancellationToken);
        Assert.Equal(HttpStatusCode.NoContent, login.StatusCode);
        Assert.Empty(await login.Content.ReadAsStringAsync(_cancellationToken));
        var setCookies = login.Headers.GetValues("Set-Cookie").ToArray();
        Assert.Contains(setCookies, x => x.StartsWith("wshAccessToken=") && x.Contains("httponly", StringComparison.OrdinalIgnoreCase));
        Assert.Contains(setCookies, x => x.StartsWith("wshRefreshToken=") && x.Contains("httponly", StringComparison.OrdinalIgnoreCase));
        var accessCookie = setCookies.Single(x => x.StartsWith("wshAccessToken=")).Split(';')[0];
        var refreshCookie = setCookies.Single(x => x.StartsWith("wshRefreshToken=")).Split(';')[0];

        using var protectedRequest = new HttpRequestMessage(HttpMethod.Get, "/currencies");
        protectedRequest.Headers.Add("Cookie", accessCookie);
        var protectedResponse = await _client.SendAsync(protectedRequest, _cancellationToken);
        Assert.True(protectedResponse.IsSuccessStatusCode);

        using var bearerRequest = new HttpRequestMessage(HttpMethod.Get, "/currencies");
        bearerRequest.Headers.Authorization = new AuthenticationHeaderValue("Bearer", CookieValue(accessCookie));
        Assert.True((await _client.SendAsync(bearerRequest, _cancellationToken)).IsSuccessStatusCode);

        using var refreshRequest = new HttpRequestMessage(HttpMethod.Post, "/auth/refresh");
        refreshRequest.Headers.Add("Cookie", refreshCookie);
        var refresh = await _client.SendAsync(refreshRequest, _cancellationToken);
        Assert.Equal(HttpStatusCode.NoContent, refresh.StatusCode);
        Assert.Empty(await refresh.Content.ReadAsStringAsync(_cancellationToken));
        var refreshedCookie = refresh.Headers.GetValues("Set-Cookie").Single(x => x.StartsWith("wshAccessToken="));
        Assert.Contains("httponly", refreshedCookie, StringComparison.OrdinalIgnoreCase);
        Assert.NotEqual(accessCookie, refreshedCookie.Split(';')[0]);
        using var refreshedRequest = new HttpRequestMessage(HttpMethod.Get, "/currencies");
        refreshedRequest.Headers.Add("Cookie", refreshedCookie.Split(';')[0]);
        Assert.True((await _client.SendAsync(refreshedRequest, _cancellationToken)).IsSuccessStatusCode);

        using var logoutRequest = new HttpRequestMessage(HttpMethod.Post, "/auth/logout");
        logoutRequest.Headers.Add("Cookie", refreshCookie);
        var logout = await _client.SendAsync(logoutRequest, _cancellationToken);
        Assert.True(logout.IsSuccessStatusCode);
        var db = scope.ServiceProvider.GetRequiredService<MainDbContext>();
        var tokenService = scope.ServiceProvider.GetRequiredService<IRefreshTokenService>();
        var storedToken = await db.RefreshTokens.SingleAsync(
            x => x.HashedToken == tokenService.HashRefreshToken(CookieValue(refreshCookie)), _cancellationToken);
        Assert.NotNull(storedToken.RevokedAt);

        using var revokedRequest = new HttpRequestMessage(HttpMethod.Post, "/auth/refresh");
        revokedRequest.Headers.Add("Cookie", refreshCookie);
        Assert.Equal(HttpStatusCode.Unauthorized, (await _client.SendAsync(revokedRequest, _cancellationToken)).StatusCode);
    }
}
