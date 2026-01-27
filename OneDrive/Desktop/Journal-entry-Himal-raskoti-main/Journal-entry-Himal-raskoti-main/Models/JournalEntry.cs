using SQLite;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;

namespace Journal_entry_Himal_Raskoti.Models
{
    public class JournalEntry
    {
        [PrimaryKey, AutoIncrement] // SQLite primary key
        public int Id { get; set; }

        public string Title { get; set; } = "";
        public string Content { get; set; } = "";

        // Mood Tracking
        public string PrimaryMood { get; set; } = "";
        public string SecondaryMoodsJson { get; set; } = "[]";

        [Ignore] // Not stored directly in DB
        public List<string> SecondaryMoods
        {
            get => string.IsNullOrEmpty(SecondaryMoodsJson)
                    ? new List<string>()
                    : JsonConvert.DeserializeObject<List<string>>(SecondaryMoodsJson) ?? new List<string>();
            set => SecondaryMoodsJson = JsonConvert.SerializeObject(value);
        }

        // Tagging System
        public string TagsJson { get; set; } = "[]";

        [Ignore] 
        public List<string> Tags
        {
            get => string.IsNullOrEmpty(TagsJson)
                    ? new List<string>()
                    : JsonConvert.DeserializeObject<List<string>>(TagsJson) ?? new List<string>();
            set => TagsJson = JsonConvert.SerializeObject(value);
        }

        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; } // Timestamps
    }
}
