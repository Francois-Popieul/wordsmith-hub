using System.IdentityModel.Tokens.Jwt;
using System.Net;
using System.Net.Http.Json;
using System.Text.Encodings.Web;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.BearerToken;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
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
            services.AddAuthentication()
                .AddScheme<AuthenticationSchemeOptions, AnonymousTestAuthHandler>("AnonymousTest", _ => { });
            services.PostConfigure<AuthenticationOptions>(options =>
            {
                options.DefaultAuthenticateScheme = "AnonymousTest";
                options.DefaultChallengeScheme = "AnonymousTest";
                options.DefaultScheme = "AnonymousTest";
            });
        });
    }
}

public class AnonymousTestAuthHandler(
    IOptionsMonitor<AuthenticationSchemeOptions> options, ILoggerFactory logger, UrlEncoder encoder)
    : AuthenticationHandler<AuthenticationSchemeOptions>(options, logger, encoder)
{
    protected override Task<AuthenticateResult> HandleAuthenticateAsync() =>
        Task.FromResult(AuthenticateResult.NoResult());
}

public class RefreshAccessTokenEndpointTests(
    AuthenticationWebApplicationFactory factory, ITestContextAccessor testContextAccessor)
    : IClassFixture<AuthenticationWebApplicationFactory>
{
    private const string Password = "SecurePassword123!";
    private readonly HttpClient _client = factory.CreateClient();
    private readonly CancellationToken _cancellationToken = testContextAccessor.Current.CancellationToken;

    [Fact]
    public async Task LoginToken_CanRefreshAccessToken()
    {
        using var scope = factory.Services.CreateScope();
        var users = scope.ServiceProvider.GetRequiredService<UserManager<AppUser>>();
        var email = $"{Guid.NewGuid()}@example.test";
        var user = new AppUser { UserName = email, Email = email };
        Assert.True((await users.CreateAsync(user, Password)).Succeeded);

        var login = await _client.PostAsJsonAsync("/auth/login", new { email, password = Password }, _cancellationToken);
        Assert.Equal(HttpStatusCode.OK, login.StatusCode);
        var loginTokens = await login.Content.ReadFromJsonAsync<AccessTokenResponse>(cancellationToken: _cancellationToken);
        Assert.NotNull(loginTokens);
        Assert.NotEqual("refresh", loginTokens.RefreshToken);

        var db = scope.ServiceProvider.GetRequiredService<MainDbContext>();
        var tokenService = scope.ServiceProvider.GetRequiredService<IRefreshTokenService>();
        var storedToken = await db.RefreshTokens.SingleAsync(
            x => x.HashedToken == tokenService.HashRefreshToken(loginTokens.RefreshToken), _cancellationToken);
        Assert.Equal(Guid.Parse(user.Id), storedToken.UserId);
        Assert.NotEqual(loginTokens.RefreshToken, storedToken.HashedToken);

        var response = await _client.PostAsJsonAsync("/auth/refresh",
            new { refreshToken = loginTokens.RefreshToken }, _cancellationToken);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var refreshed = await response.Content.ReadFromJsonAsync<AccessTokenResponse>(cancellationToken: _cancellationToken);
        Assert.NotNull(refreshed);
        Assert.Equal(loginTokens.RefreshToken, refreshed.RefreshToken);
        Assert.Equal(600, refreshed.ExpiresIn);
        var jwtHandler = new JwtSecurityTokenHandler();
        var originalJwt = jwtHandler.ReadJwtToken(loginTokens.AccessToken);
        var refreshedJwt = jwtHandler.ReadJwtToken(refreshed.AccessToken);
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

        var response = await _client.PostAsJsonAsync("/auth/refresh", new { refreshToken = token }, _cancellationToken);
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Theory]
    [InlineData("")]
    [InlineData(null)]
    public async Task Refresh_RejectsMissingToken(string? token)
    {
        var response = await _client.PostAsJsonAsync("/auth/refresh", new { refreshToken = token }, _cancellationToken);
        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Refresh_RejectsOversizedToken()
    {
        var response = await _client.PostAsJsonAsync("/auth/refresh",
            new { refreshToken = new string('a', 501) }, _cancellationToken);
        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }
}
