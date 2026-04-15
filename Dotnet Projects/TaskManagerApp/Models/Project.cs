namespace TaskManagerApp.Models
{
    public class Project
    {
        public int ProjectId { get; set; }
        private string Title { get; set; }
        private string Description { get; set; }
        private DateTime Start_date { get; set; }

        private DateTime End_date { get; set; }

        private string Owner { get; set; }
    }
}
