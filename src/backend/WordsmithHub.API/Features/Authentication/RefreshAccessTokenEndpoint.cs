using FastEndpoints;

namespace WordsmithHub.API.Features.Authentication;

public class RefreshAccessTokenEndpoint(IConfiguration configuration)
    : EndpointWithoutRequest
{
    public override void Configure()
    {
        Post("/auth/refresh");
        Description(x => x.WithTags("authentication")
            .ClearDefaultProduces(StatusCodes.Status200OK)
            .Produces(StatusCodes.Status204NoContent)
            .Produces(StatusCodes.Status401Unauthorized));
        AllowAnonymous();
    }

    public override async Task HandleAsync(CancellationToken cancellationToken)
    {
        var refreshToken = HttpContext.Request.Cookies["wshRefreshToken"];
        if (string.IsNullOrWhiteSpace(refreshToken) || refreshToken.Length > 500)
        {
            await Send.UnauthorizedAsync(cancellationToken);
            return;
        }

        var result = await new RefreshAccessTokenCommand(refreshToken).ExecuteAsync(cancellationToken);
        if (!result.Succeeded)
        {
            await Send.UnauthorizedAsync(cancellationToken);
            return;
        }

        var accessTokenSeconds = configuration.GetSection("Jwt").GetValue<int>("AccessTokenSeconds");
        HttpContext.Response.Headers.CacheControl = "no-store";
        HttpContext.Response.Cookies.Append("wshAccessToken", result.Token!, new CookieOptions
        {
            HttpOnly = true,
            Secure = HttpContext.Request.IsHttps,
            SameSite = SameSiteMode.Strict,
            Expires = DateTimeOffset.UtcNow.AddSeconds(accessTokenSeconds)
        });

        await Send.NoContentAsync(cancellationToken);
    }
}
