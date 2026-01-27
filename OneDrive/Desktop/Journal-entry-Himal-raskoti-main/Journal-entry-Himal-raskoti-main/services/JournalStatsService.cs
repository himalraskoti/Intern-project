using Journal_entry_Himal_Raskoti.Models;

namespace Journal_entry_Himal_Raskoti.Services
{
    public class JournalStatsService
    {
        public int CurrentStreak { get; private set; }
        public int LongestStreak { get; private set; }
        public List<DateTime> MissedDays { get; private set; } = new();
        public Dictionary<string, int> MoodCounts { get; private set; } = new();
        public Dictionary<string, int> TagCounts { get; private set; } = new();
        public List<KeyValuePair<string, int>> TopMoods { get; private set; } = new();
        public List<KeyValuePair<string, int>> TopTags { get; private set; } = new();
        public List<(DateTime Date, int WordCount)> WordTrends { get; private set; } = new();

        // Main method to calculate all statistics
        public void CalculateStats(List<JournalEntry> entries)
        {
            if (entries == null || !entries.Any()) return;

            var sortedDates = entries
                .OrderBy(e => e.CreatedAt.Date)
                .Select(e => e.CreatedAt.Date)
                .Distinct()
                .ToList();

            CalculateStreaks(sortedDates);
            CalculateMoods(entries);
            CalculateTags(entries);
            CalculateWordTrends(entries);
        }

        private void CalculateStreaks(List<DateTime> sortedDates)
        {
            // Current streak: count consecutive days with entries from today backwards
            CurrentStreak = 0;
            DateTime dayPointer = DateTime.Today;
            while (sortedDates.Contains(dayPointer))
            {
                CurrentStreak++;
                dayPointer = dayPointer.AddDays(-1);
            }

            // Longest streak
            int tempStreak = 1;
            LongestStreak = 1;
            for (int i = 1; i < sortedDates.Count; i++)
            {
                if (sortedDates[i - 1].AddDays(1) == sortedDates[i])
                    tempStreak++;
                else
                    tempStreak = 1;

                if (tempStreak > LongestStreak)
                    LongestStreak = tempStreak;
            }

            // Missed days
            MissedDays = new List<DateTime>();
            for (DateTime date = sortedDates.First(); date <= DateTime.Today; date = date.AddDays(1))
            {
                if (!sortedDates.Contains(date))
                    MissedDays.Add(date);
            }
        }

        //calculate moods
        private void CalculateMoods(List<JournalEntry> entries)
        {
            var moodDict = new Dictionary<string, int>();

            foreach (var entry in entries)
            {
                if (!string.IsNullOrWhiteSpace(entry.PrimaryMood))
                {
                    if (moodDict.ContainsKey(entry.PrimaryMood))
                        moodDict[entry.PrimaryMood]++;
                    else
                        moodDict[entry.PrimaryMood] = 1;
                }

                if (entry.SecondaryMoods != null)
                {
                    foreach (var mood in entry.SecondaryMoods)
                    {
                        if (moodDict.ContainsKey(mood))
                            moodDict[mood]++;
                        else
                            moodDict[mood] = 1;
                    }
                }
            }

            MoodCounts = moodDict.OrderByDescending(m => m.Value)
                                 .ToDictionary(m => m.Key, m => m.Value);
        }

        //calculate tags
        private void CalculateTags(List<JournalEntry> entries)
        {
            var tagDict = new Dictionary<string, int>();

            foreach (var entry in entries)
            {
                if (entry.Tags != null)
                {
                    foreach (var tag in entry.Tags)
                    {
                        if (tagDict.ContainsKey(tag))
                            tagDict[tag]++;
                        else
                            tagDict[tag] = 1;
                    }
                }
            }

            TagCounts = tagDict.OrderByDescending(t => t.Value)
                               .ToDictionary(t => t.Key, t => t.Value);

            TopTags = TagCounts.Take(5).ToList();
        }

        private void CalculateWordTrends(List<JournalEntry> entries)
        {
            WordTrends = entries
                .OrderBy(e => e.CreatedAt)
                .Select(e => (
                    e.CreatedAt.Date,
                    string.IsNullOrWhiteSpace(e.Content)
                        ? 0
                        : e.Content.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length
                ))
                .ToList();
        }
    }
}
