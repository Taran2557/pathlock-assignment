using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MiniProjectManager.Api.Controllers
{
    public class ScheduleTask
    {
        public string Title { get; set; } = string.Empty;
        public int EstimatedHours { get; set; }
        public DateTime? DueDate { get; set; }
        public List<string> Dependencies { get; set; } = new();
    }

    public class ScheduleInput
    {
        public List<ScheduleTask> Tasks { get; set; } = new();
    }

    public class ScheduleOutput
    {
        public List<string> RecommendedOrder { get; set; } = new();
    }

    [ApiController]
    [Authorize]
    [Route("api/v1/projects")] 
    public class ScheduleController : ControllerBase
    {
        [HttpPost("{projectId}/schedule")]
        public ActionResult<ScheduleOutput> Schedule(Guid projectId, [FromBody] ScheduleInput input)
        {
            var tasks = input.Tasks;
            var map = tasks.ToDictionary(t => t.Title, t => t);
            var indeg = new Dictionary<string,int>();
            var adj = new Dictionary<string,List<string>>();

            foreach (var t in tasks)
            {
                indeg[t.Title] = 0;
                adj[t.Title] = new List<string>();
            }
            foreach (var t in tasks)
            {
                foreach (var d in t.Dependencies)
                {
                    if (!map.ContainsKey(d)) return BadRequest($"Unknown dependency: {d}");
                    indeg[t.Title] = indeg[t.Title] + 1;
                    adj[d].Add(t.Title);
                }
            }

            var pq = new PriorityQueue<string, (DateTime, int, string)>();
            foreach (var kv in indeg)
                if (kv.Value == 0)
                    pq.Enqueue(kv.Key, (map[kv.Key].DueDate ?? DateTime.MaxValue, map[kv.Key].EstimatedHours, kv.Key));

            var order = new List<string>();
            while (pq.Count > 0)
            {
                var u = pq.Dequeue();
                order.Add(u);
                foreach (var v in adj[u])
                {
                    indeg[v] = indeg[v] - 1;
                    if (indeg[v] == 0)
                        pq.Enqueue(v, (map[v].DueDate ?? DateTime.MaxValue, map[v].EstimatedHours, v));
                }
            }

            if (order.Count != tasks.Count) return BadRequest("Cycle detected");
            return Ok(new ScheduleOutput { RecommendedOrder = order });
        }
    }
}
