using WordsmithHub.Infrastructure.Authentication.RefreshToken;

namespace WordsmithHub.API.Services.TokenService;

public sealed class ExpiredRefreshTokenCleanupService(
    IServiceScopeFactory scopeFactory,
    ILogger<ExpiredRefreshTokenCleanupService> logger) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromMinutes(1));
        do
        {
            try
            {
                int count;
                do
                {
                    using var scope = scopeFactory.CreateScope();
                    var repository = scope.ServiceProvider.GetRequiredService<IRefreshTokenRepository>();
                    count = await repository.RevokeExpiredAsync(DateTimeOffset.UtcNow, stoppingToken);
                } while (count == 500);
            }
            catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
            {
                return;
            }
            catch (Exception exception)
            {
                logger.LogError(exception, "Failed to revoke expired refresh tokens.");
            }
        } while (await timer.WaitForNextTickAsync(stoppingToken));
    }
}
