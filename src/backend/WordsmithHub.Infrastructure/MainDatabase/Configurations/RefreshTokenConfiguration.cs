using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using WordsmithHub.Infrastructure.Authentication.RefreshToken;

namespace WordsmithHub.Infrastructure.MainDatabase.Configurations;

public class RefreshTokenConfiguration : IEntityTypeConfiguration<RefreshToken>
{
    public void Configure(EntityTypeBuilder<RefreshToken> builder)
    {
        builder.ToTable("RefreshTokens");
        builder.HasKey(rt => rt.Id);
        builder.Property(rt => rt.Id).ValueGeneratedNever();
        builder.Property(rt => rt.UserId).IsRequired();
        builder.Property(rt => rt.HashedToken).IsRequired().HasMaxLength(500);
        builder.Property(rt => rt.CreatedAt).IsRequired();
        builder.Property(rt => rt.ExpiresAt).IsRequired();
        builder.Property(rt => rt.RevokedAt).IsRequired(false);
    }
}
