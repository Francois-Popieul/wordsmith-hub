namespace WordsmithHub.Infrastructure.Authentication.RefreshToken;

public interface IRefreshTokenRepository
{
    Task<RefreshToken?> GetByHashedTokenAsync(string hashedToken, CancellationToken cancellationToken = default);
    Task AddAsync(RefreshToken token, CancellationToken cancellationToken = default);
    Task UpdateAsync(RefreshToken token, CancellationToken cancellationToken = default);
    Task RevokeAsync(Guid tokenId, string newToken, CancellationToken cancellationToken = default);
    Task<int> RevokeExpiredAsync(DateTimeOffset now, CancellationToken cancellationToken = default);
}