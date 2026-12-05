using FastEndpoints;
using FluentValidation;
using JetBrains.Annotations;
using Microsoft.AspNetCore.Authentication.BearerToken;

namespace WordsmithHub.API.Features.Authentication;

[UsedImplicitly]
public record RefreshAccessTokenRequest(string RefreshToken);

public class RefreshAccessTokenRequestValidator : Validator<RefreshAccessTokenRequest>
{
    public RefreshAccessTokenRequestValidator()
    {
        RuleFor(x => x.RefreshToken)
            .NotEmpty().WithMessage("Le jeton de renouvellement est requis.")
            .MaximumLength(500).WithMessage("Le jeton de renouvellement est invalide.");
    }
}

public class RefreshAccessTokenEndpoint(IConfiguration configuration)
    : Endpoint<RefreshAccessTokenRequest, AccessTokenResponse>
{
    public override void Configure()
    {
        Post("/auth/refresh");
        Description(x => x.WithTags("authentication")
            .Produces(StatusCodes.Status401Unauthorized));
        AllowAnonymous();
    }

    public override async Task HandleAsync(RefreshAccessTokenRequest request, CancellationToken cancellationToken)
    {
        var result = await new RefreshAccessTokenCommand(request.RefreshToken).ExecuteAsync(cancellationToken);
        if (!result.Succeeded)
        {
            await Send.UnauthorizedAsync(cancellationToken);
            return;
        }

        await Send.OkAsync(new AccessTokenResponse
        {
            AccessToken = result.Token!,
            RefreshToken = request.RefreshToken,
            ExpiresIn = configuration.GetSection("Jwt").GetValue<int>("AccessTokenSeconds")
        }, cancellationToken);
    }
}
