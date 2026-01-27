using Journal_entry_Himal_Raskoti.Models;
using SQLite;

namespace Journal_entry_Himal_Raskoti.Services
{
    public static class DatabaseService
    {
        private static SQLiteAsyncConnection _database;

        // Get SQLite connection (singleton)
        public static async Task<SQLiteAsyncConnection> GetConnectionAsync()
        {
            if (_database != null)
                return _database;

            var desktopPath = Environment.GetFolderPath(Environment.SpecialFolder.Desktop);
            var dbPath = Path.Combine(desktopPath, "journal.db");




            _database = new SQLiteAsyncConnection(dbPath);

            // Create User table if it doesn't exist
            await _database.CreateTableAsync<User>();
            await _database.CreateTableAsync<JournalEntry>(); 

            return _database;
        }
    }
}
