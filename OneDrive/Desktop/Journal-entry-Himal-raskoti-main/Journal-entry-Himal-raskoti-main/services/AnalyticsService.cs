using Journal_entry_Himal_Raskoti.Models;
using SQLite;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Journal_entry_Himal_Raskoti.Services
{
    public class AnalyticsService
    {
        private readonly SQLiteAsyncConnection _database;

        public AnalyticsService(SQLiteAsyncConnection database)
        {
            _database = database;
        }

        //Mood Distribution
        public async Task<Dictionary<string, int>> GetMoodDistribution()
        {
            var entries = await _database.Table<JournalEntry>().ToListAsync();
            var moodCounts = new Dictionary<string, int>();

            foreach (var entry in entries)
            {
                // Add primary mood
                if (!string.IsNullOrWhiteSpace(entry.PrimaryMood))
                {
                    if (moodCounts.ContainsKey(entry.PrimaryMood))
                        moodCounts[entry.PrimaryMood]++;
                    else
                        moodCounts[entry.PrimaryMood] = 1;
                }

                // Add secondary moods
                foreach (var mood in entry.SecondaryMoods)
                {
                    if (moodCounts.ContainsKey(mood))
                        moodCounts[mood]++;
                    else
                        moodCounts[mood] = 1;
                }
            }

            return moodCounts;
        }

        // Most Used Tags / Tag Breakdown
        public async Task<Dictionary<string, int>> GetTagDistribution()
        {
            var entries = await _database.Table<JournalEntry>().ToListAsync();
            var tagCounts = new Dictionary<string, int>();

            foreach (var entry in entries)
            {
                foreach (var tag in entry.Tags)
                {
                    if (tagCounts.ContainsKey(tag))
                        tagCounts[tag]++;
                    else
                        tagCounts[tag] = 1;
                }
            }

            return tagCounts;
        }

        // Word Count Trends
        public async Task<List<(DateTime Date, int WordCount)>> GetWordCountTrends()
        {
            var entries = await _database.Table<JournalEntry>()
                                         .OrderBy(e => e.CreatedAt)
                                         .ToListAsync();

            var trends = new List<(DateTime Date, int WordCount)>();

            foreach (var entry in entries)
            {
                int wordCount = string.IsNullOrWhiteSpace(entry.Content)
                                ? 0
                                : entry.Content.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;

                trends.Add((entry.CreatedAt.Date, wordCount));
            }

            return trends;
        }
    }
}
