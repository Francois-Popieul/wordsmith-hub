using FastEndpoints;
using JetBrains.Annotations;
using Microsoft.AspNetCore.Identity;
using WordsmithHub.API.Services.TokenService;
using WordsmithHub.Infrastructure.Authentication.RefreshToken;
using WordsmithHub.Infrastructure.IdentityDatabase;

namespace WordsmithHub.API.Features.Authentication;

public record RefreshAccessTokenCommand(string RefreshToken) : ICommand<RefreshAccessTokenResult>;

public sealed record RefreshAccessTokenResult(bool Succeeded, string? Token);

[UsedImplicitly]
public class RefreshAccessTokenHandler(
    UserManager<AppUser> userManager,
    ITokenService tokenService,
    IRefreshTokenService refreshTokenService,
    IRefreshTokenRepository refreshTokenRepository)
    : ICommandHandler<RefreshAccessTokenCommand, RefreshAccessTokenResult>
{
    public async Task<RefreshAccessTokenResult> ExecuteAsync(
        RefreshAccessTokenCommand command, CancellationToken cancellationToken)
    {
        var hash = refreshTokenService.HashRefreshToken(command.RefreshToken);
        var refreshToken = await refreshTokenRepository.GetByHashedTokenAsync(hash, cancellationToken);

        if (refreshToken == null || refreshToken.IsRevoked)
            return new RefreshAccessTokenResult(false, null);

        if (refreshToken.IsExpired)
        {
            refreshToken.RevokedAt = DateTimeOffset.UtcNow;
            await refreshTokenRepository.UpdateAsync(refreshToken, cancellationToken);
            return new RefreshAccessTokenResult(false, null);
        }

        var user = await userManager.FindByIdAsync(refreshToken.UserId.ToString());
        if (user == null)
            return new RefreshAccessTokenResult(false, null);

        var accessToken = await tokenService.CreateAccessTokenAsync(user);
        return new RefreshAccessTokenResult(true, accessToken);
    }
}
