using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;
using Journal_entry_Himal_Raskoti.Models;

namespace Journal_entry_Himal_Raskoti.Services
{
    public class PdfExportService
    {
        public byte[] GenerateJournalPdf(List<JournalEntry> entries)
        {
            QuestPDF.Settings.License = LicenseType.Community; // Set license type

            return Document.Create(container =>
            {
                container.Page(page =>
                {
                    page.Margin(30); 

                    page.Header().Text("📔 Journal Export")
                        .FontSize(20)
                        .Bold()
                        .AlignCenter();

                    page.Content().Column(col =>
                    {
                        foreach (var entry in entries)
                        {
                            col.Item().PaddingBottom(10).BorderBottom(1).Column(c =>
                            {
                                c.Item().Text(entry.Title).Bold().FontSize(14);
                                c.Item().Text($"Date: {entry.CreatedAt:dd MMM yyyy}");
                                c.Item().Text($"Primary Mood: {entry.PrimaryMood}");
                                c.Item().Text($"Secondary Moods: {string.Join(", ", entry.SecondaryMoods)}");
                                c.Item().Text($"Tags: {string.Join(", ", entry.Tags)}");

                                c.Item().PaddingTop(5)
                                    .Text(entry.Content)
                                    .FontSize(11);
                            });
                        }
                    });

                    page.Footer()
                        .AlignCenter()
                        .Text(txt =>
                        {
                            txt.Span("Generated on ");
                            txt.Span(DateTime.Now.ToString("dd MMM yyyy"));
                        });
                });
            }).GeneratePdf();
        }
    }
}
