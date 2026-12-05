using FastEndpoints;
using JetBrains.Annotations;
using Microsoft.AspNetCore.Identity;
using WordsmithHub.API.Services.TokenService;
using WordsmithHub.Infrastructure.Authentication.RefreshToken;
using WordsmithHub.Infrastructure.IdentityDatabase;

namespace WordsmithHub.API.Features.Authentication;

public record LoginUserCommand(string Email, string Password) : ICommand<LoginResult>;

public sealed record LoginResult(bool Succeeded, string? Token, string? RefreshToken);

[UsedImplicitly]
public class LoginUserHandler(
    UserManager<AppUser> userManager,
    ITokenService tokenService,
    IRefreshTokenService refreshTokenService,
    IRefreshTokenRepository refreshTokenRepository)
    : ICommandHandler<LoginUserCommand, LoginResult>
{
    public async Task<LoginResult> ExecuteAsync(LoginUserCommand command, CancellationToken cancellationToken)
    {
        var user = await userManager.FindByEmailAsync(command.Email);

        if (user == null || !await userManager.CheckPasswordAsync(user, command.Password))
            return new LoginResult(false, null, null);

        var accessToken = await tokenService.CreateAccessTokenAsync(user);

        var plainRefreshToken = refreshTokenService.GenerateRefreshToken();

        var refreshToken = new RefreshToken
        {
            Id = Guid.NewGuid(),
            UserId = Guid.Parse(user.Id),
            HashedToken = refreshTokenService.HashRefreshToken(plainRefreshToken),
            CreatedAt = DateTimeOffset.UtcNow,
            ExpiresAt = DateTimeOffset.UtcNow.AddDays(7)
        };

        await refreshTokenRepository.AddAsync(refreshToken, cancellationToken);

        return new LoginResult(true, accessToken, plainRefreshToken);
    }
}
