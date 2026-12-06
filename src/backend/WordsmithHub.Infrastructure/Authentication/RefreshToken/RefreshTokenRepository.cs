using Microsoft.EntityFrameworkCore;
using WordsmithHub.Infrastructure.MainDatabase;

namespace WordsmithHub.Infrastructure.Authentication.RefreshToken;

public class RefreshTokenRepository(MainDbContext context) : IRefreshTokenRepository
{
    public async Task<RefreshToken?> GetByHashedTokenAsync(string hashedToken,
        CancellationToken cancellationToken = default)
    {
        return await context.RefreshTokens.FirstOrDefaultAsync(rt => rt.HashedToken == hashedToken,
            cancellationToken) ?? null;
    }

    public async Task AddAsync(RefreshToken token, CancellationToken cancellationToken = default)
    {
        await context.RefreshTokens.AddAsync(token, cancellationToken);
        await context.SaveChangesAsync(cancellationToken);
    }

    public async Task UpdateAsync(RefreshToken token, CancellationToken cancellationToken = default)
    {
        context.Update(token);
        await context.SaveChangesAsync(cancellationToken);
    }

    public async Task RevokeAsync(Guid tokenId, string newToken, CancellationToken cancellationToken = default)
    {
        var refreshToken =
            await context.RefreshTokens.FirstOrDefaultAsync(rt => rt.Id == tokenId,
                cancellationToken);
        if (refreshToken != null)
        {
            refreshToken.RevokedAt = DateTime.UtcNow;
            refreshToken.ReplacedBy = newToken;
            await context.SaveChangesAsync(cancellationToken);
        }
    }

    public async Task<int> RevokeExpiredAsync(DateTimeOffset now, CancellationToken cancellationToken = default)
    {
        var expired = await context.RefreshTokens
            .Where(token => token.RevokedAt == null && token.ExpiresAt <= now)
            .OrderBy(token => token.ExpiresAt)
            .Take(500)
            .ToListAsync(cancellationToken);

        foreach (var token in expired)
            token.RevokedAt = now;

        if (expired.Count > 0)
            await context.SaveChangesAsync(cancellationToken);
        return expired.Count;
    }
}