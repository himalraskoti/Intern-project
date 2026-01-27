using Journal_entry_Himal_Raskoti.Models;
using SQLite;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.Text.Json;

namespace Journal_entry_Himal_Raskoti.Services
{
    public class JournalEntryService
    {
        private SQLiteAsyncConnection _db;
        private static bool _initialized = false;

        // Initialize SQLite connection and table
        private async Task InitAsync()
        {
            if (_initialized) return;

            _db = await DatabaseService.GetConnectionAsync();
            await _db.CreateTableAsync<JournalEntry>(); // Create table if not exists
            _initialized = true;
        }

        // Get journal entry for a specific date
        public async Task<JournalEntry> GetEntryByDateAsync(DateTime date)
        {
            await InitAsync();

            var start = date.Date;
            var end = start.AddDays(1);

            return await _db.Table<JournalEntry>()
                            .Where(e => e.CreatedAt >= start && e.CreatedAt < end)
                            .FirstOrDefaultAsync();
        }

        // Save new entry or update existing entry for today
     public async Task<JournalEntry> SaveEntryAsync(
     string title,
     string content,
     string primaryMood,
     List<string> secondaryMoods,
     List<string> tags)
        {
            await InitAsync();

            var entry = await GetEntryByDateAsync(DateTime.Today);

            if (entry == null)
            {
                entry = new JournalEntry
                {
                    Title = title,
                    Content = content,
                    PrimaryMood = primaryMood,
                    SecondaryMoods = secondaryMoods ?? new List<string>(),
                    Tags = tags ?? new List<string>(),
                    CreatedAt = DateTime.Now,
                    UpdatedAt = DateTime.Now
                };
                await _db.InsertAsync(entry);
            }
            else
            {
                entry.Title = title;
                entry.Content = content;
                entry.PrimaryMood = primaryMood;
                entry.SecondaryMoods = secondaryMoods ?? new List<string>();
                entry.Tags = tags ?? new List<string>();
                entry.UpdatedAt = DateTime.Now;

                await _db.UpdateAsync(entry);
            }

            return entry;
        }

        // Delete entry by ID
        public async Task DeleteEntryAsync(int id)
        {
            await InitAsync();

            var entry = await _db.Table<JournalEntry>().FirstOrDefaultAsync(e => e.Id == id);
            if (entry != null)
                await _db.DeleteAsync(entry);
        }

        // Get all journal entries ordered by date descending
        public async Task<List<JournalEntry>> GetAllEntriesAsync()
        {
            await InitAsync();
            return await _db.Table<JournalEntry>()
                            .OrderByDescending(e => e.CreatedAt)
                            .ToListAsync();
        }
    }
}
