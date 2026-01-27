namespace Journal_entry_Himal_Raskoti
{
    public partial class App : Application
    {
        public App()
        {
            InitializeComponent();
        }

        protected override Window CreateWindow(IActivationState? activationState)
        {
            return new Window(new MainPage()) { Title = "Journal_entry Himal_Raskoti" };
        }
    }
}
