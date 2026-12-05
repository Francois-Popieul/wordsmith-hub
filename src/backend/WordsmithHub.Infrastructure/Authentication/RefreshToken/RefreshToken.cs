namespace WordsmithHub.Infrastructure.Authentication.RefreshToken;

public class RefreshToken
{
    public required Guid Id { get; set; }
    public required Guid UserId { get; set; }
    public required string HashedToken { get; set; }
    public required DateTimeOffset CreatedAt { get; set; }
    public required DateTimeOffset ExpiresAt { get; set; }
    public DateTimeOffset? RevokedAt { get; set; }
    public string? ReplacedBy { get; set; }
    public bool IsExpired => DateTimeOffset.UtcNow >= ExpiresAt;
    public bool IsRevoked => RevokedAt != null;
}
