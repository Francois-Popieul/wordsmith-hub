using FastEndpoints;
using JetBrains.Annotations;
using WordsmithHub.API.Features.Common;
using WordsmithHub.API.Features.Common.Results;
using WordsmithHub.Infrastructure.Authentication.RefreshToken;

namespace WordsmithHub.API.Features.Authentication;

[UsedImplicitly]
public class LogoutUserEndpoint(IRefreshTokenService refreshTokenService) : ApiEndpointWithoutRequest<NoContent>
{
    public override void Configure()
    {
        Post("/auth/logout");
        Description(x => x.WithTags("authentication"));
        AllowAnonymous();
    }

    public override async Task HandleAsync(CancellationToken cancellationToken)
    {
        var refreshToken = HttpContext.Request.Cookies["wshRefreshToken"];
        if (!string.IsNullOrEmpty(refreshToken))
            await refreshTokenService.RevokeRefreshToken(refreshToken, cancellationToken);

        HttpContext.Response.Cookies.Delete("wshAccessToken", new CookieOptions
        {
            HttpOnly = true,
            Secure = !HttpContext.Request.IsHttps ? false : true,
            SameSite = SameSiteMode.Strict
        });

        HttpContext.Response.Cookies.Delete("wshRefreshToken", new CookieOptions
        {
            HttpOnly = true,
            Secure = !HttpContext.Request.IsHttps ? false : true,
            SameSite = SameSiteMode.Strict
        });

        var result = OperationResult.Success<NoContent>(default!);
        await SendResult(result, cancellationToken);
    }
}
