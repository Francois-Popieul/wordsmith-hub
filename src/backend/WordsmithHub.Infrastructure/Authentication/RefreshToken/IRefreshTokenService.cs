namespace WordsmithHub.Infrastructure.Authentication.RefreshToken;

public interface IRefreshTokenService
{
    string GenerateRefreshToken();
    string HashRefreshToken(string token);
    Task RevokeRefreshToken(string token, CancellationToken cancellationToken = default);
}
