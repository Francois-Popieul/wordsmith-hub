using System.Security.Cryptography;
using System.Text;

namespace WordsmithHub.Infrastructure.Authentication.RefreshToken;

public class RefreshTokenService(IRefreshTokenRepository refreshTokenRepository) : IRefreshTokenService
{
    public string GenerateRefreshToken()
    {
        return Convert.ToBase64String(RandomNumberGenerator.GetBytes(64));
    }

    public string HashRefreshToken(string token)
    {
        return Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(token)));
    }

    public async Task RevokeRefreshToken(string token)
    {
        var hash = HashRefreshToken(token);

        var existingRefreshToken = await refreshTokenRepository.GetByHashedTokenAsync(hash);

        if (existingRefreshToken == null)
            return;

        existingRefreshToken.RevokedAt = new DateTimeOffset(DateTime.UtcNow);
        await refreshTokenRepository.UpdateAsync(existingRefreshToken);
    }
}
