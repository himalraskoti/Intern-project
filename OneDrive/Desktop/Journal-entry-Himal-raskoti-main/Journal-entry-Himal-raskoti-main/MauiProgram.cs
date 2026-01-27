using Journal_entry_Himal_Raskoti.Services;
using Microsoft.Extensions.Logging;
using SQLitePCL;

namespace Journal_entry_Himal_Raskoti
{
    public static class MauiProgram
    {
        public static MauiApp CreateMauiApp()
        {
            // Initialize SQLite native libraries
            Batteries_V2.Init();

            var builder = MauiApp.CreateBuilder();

            builder
                .UseMauiApp<App>()
                .ConfigureFonts(fonts =>
                {
                    fonts.AddFont("OpenSans-Regular.ttf", "OpenSansRegular");
                });

            builder.Services.AddMauiBlazorWebView();

#if DEBUG
            builder.Services.AddBlazorWebViewDeveloperTools();
            builder.Logging.AddDebug();
#endif

            //Register services
            builder.Services.AddSingleton<UserService>();
            builder.Services.AddSingleton<JournalEntryService>();
            builder.Services.AddSingleton<JournalStatsService>();
            builder.Services.AddSingleton<ThemeService>();
            builder.Services.AddSingleton<AnalyticsService>();
            builder.Services.AddSingleton<PdfExportService>();



            return builder.Build();
        }
    }
}
