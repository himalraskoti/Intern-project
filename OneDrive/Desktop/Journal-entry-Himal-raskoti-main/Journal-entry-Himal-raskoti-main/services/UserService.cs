using Journal_entry_Himal_Raskoti.Models;
using SQLite;
using System.Security.Cryptography;
using System.Text;

namespace Journal_entry_Himal_Raskoti.Services
{
    public class UserService
    {
        // Register a new user
        public async Task<bool> RegisterAsync(string username, string password)
        {
            var db = await DatabaseService.GetConnectionAsync();

            // Check if username exists
            var existingUser = await db.Table<User>()
                                       .FirstOrDefaultAsync(u => u.Username == username);

            if (existingUser != null)
                return false;

            var user = new User
            {
                Username = username,
                PasswordHash = HashPassword(password),
                CreatedAt = DateTime.Now
            };

            await db.InsertAsync(user);
            return true;
        }

        // Hash password using SHA256
        private string HashPassword(string password)
        {
            using var sha = SHA256.Create();
            return Convert.ToBase64String(
                sha.ComputeHash(Encoding.UTF8.GetBytes(password)));
        }

        // Verify password
        public bool VerifyPassword(string inputPassword, string storedHash)
        {
            return HashPassword(inputPassword) == storedHash;
        }

        // Login user
        public async Task<bool> LoginAsync(string username, string password)
        {
            var db = await DatabaseService.GetConnectionAsync();

            // Find user by username
            var user = await db.Table<User>()
                               .FirstOrDefaultAsync(u => u.Username == username);

            if (user == null)
                return false;

            // Verify password
            return VerifyPassword(password, user.PasswordHash);
        }
    }
}
