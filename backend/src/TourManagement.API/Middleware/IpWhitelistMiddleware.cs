namespace TourManagement.API.Middleware;

public class IpWhitelistMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<IpWhitelistMiddleware> _logger;
    private readonly string[] _allowedIPs;

    public IpWhitelistMiddleware(RequestDelegate next, IConfiguration configuration, ILogger<IpWhitelistMiddleware> logger)
    {
        _next = next;
        _logger = logger;
        _allowedIPs = configuration.GetSection("AllowedIPs").Get<string[]>() ?? Array.Empty<string>();
    }

    public async Task InvokeAsync(HttpContext context)
    {
        var remoteIp = context.Connection.RemoteIpAddress?.ToString();
        if (string.IsNullOrEmpty(remoteIp))
        {
            context.Response.StatusCode = 403;
            await context.Response.WriteAsync("Forbidden: Unable to determine client IP.");
            return;
        }

        var isAllowed = _allowedIPs.Any(allowed =>
            string.Equals(remoteIp, allowed, StringComparison.OrdinalIgnoreCase) ||
            (remoteIp == "::1" && allowed == "::1") ||
            (remoteIp == "127.0.0.1" && (allowed == "127.0.0.1" || allowed == "localhost")));

        if (!isAllowed)
        {
            _logger.LogWarning("Rejected request from non-whitelisted IP: {RemoteIp}", remoteIp);
            context.Response.StatusCode = 403;
            await context.Response.WriteAsync("Forbidden: IP not allowed.");
            return;
        }

        await _next(context);
    }
}
