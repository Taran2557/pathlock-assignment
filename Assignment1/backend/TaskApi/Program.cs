using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;
using TaskApi.Models;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddCors(o => o.AddDefaultPolicy(p => p
    .AllowAnyOrigin()
    .AllowAnyHeader()
    .AllowAnyMethod()));

var app = builder.Build();
app.UseCors();
app.UseSwagger();
app.UseSwaggerUI();

var tasks = new List<TaskItem>();

app.MapGet("/api/tasks", () => Results.Ok(tasks));

app.MapPost("/api/tasks", async (HttpRequest req) => {
    var body = await new StreamReader(req.Body).ReadToEndAsync();
    var dto = System.Text.Json.JsonSerializer.Deserialize<TaskItem>(body, new System.Text.Json.JsonSerializerOptions { PropertyNameCaseInsensitive = true });
    if (dto is null || string.IsNullOrWhiteSpace(dto.Description)) return Results.BadRequest("Description required");
    var t = new TaskItem { Id = Guid.NewGuid(), Description = dto.Description.Trim(), IsCompleted = false };
    tasks.Add(t);
    return Results.Created($"/api/tasks/{t.Id}", t);
});

app.MapPut("/api/tasks/{id:guid}", async (Guid id, HttpRequest req) => {
    var t = tasks.FirstOrDefault(x => x.Id == id);
    if (t is null) return Results.NotFound();
    var body = await new StreamReader(req.Body).ReadToEndAsync();
    var dto = System.Text.Json.JsonSerializer.Deserialize<TaskItem>(body, new System.Text.Json.JsonSerializerOptions { PropertyNameCaseInsensitive = true });
    if (dto is null) return Results.BadRequest();
    t.Description = string.IsNullOrWhiteSpace(dto.Description) ? t.Description : dto.Description.Trim();
    t.IsCompleted = dto.IsCompleted;
    return Results.Ok(t);
});

app.MapDelete("/api/tasks/{id:guid}", (Guid id) => {
    var t = tasks.FirstOrDefault(x => x.Id == id);
    if (t is null) return Results.NotFound();
    tasks.Remove(t);
    return Results.NoContent();
});

app.Run();
