using Microsoft.AspNetCore.Mvc;
using TaskManagerApp.Models;

namespace TaskManagerApp.Controllers
{
    public class TaskController : Controller
    {
        private static List<TaskItem> tasks = new List<TaskItem>();

        [HttpGet]
        public IActionResult GetTasks()
        {
            return Json(tasks);
        }

        [HttpPost]
        public IActionResult AddTask([FromBody] TaskItem task)
        {
            task.Id = tasks.Count + 1;
            tasks.Add(task);
            return Json(tasks);
        }

        [HttpDelete]
        public IActionResult DeleteTask(int id)
        {
            var task = tasks.FirstOrDefault(t=> t.Id == id);
            if(task!=null) tasks.Remove(task);

            return Ok();
        }
    }
}