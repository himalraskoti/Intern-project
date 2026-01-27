using SQLite;

namespace Journal_entry_Himal_Raskoti.Models
{
    public class User
    {
        [PrimaryKey, AutoIncrement] // SQLite primary key
        public int Id { get; set; }

        [Unique] // Ensure usernames are unique
        public string Username { get; set; }

        public string PasswordHash { get; set; } // Store hashed password

        public DateTime CreatedAt { get; set; }
    }
}
