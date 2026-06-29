var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/health", () => Results.Ok(new
{
    status = "ok",
    frontend = "Angular",
    apiBaseUrl = "http://localhost:5001/api"
}));

app.Run();
