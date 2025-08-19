import { FridayClient } from '@/components/friday-client';
import { DateTimeDisplay } from '@/components/date-time-display';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="py-6 sm:py-8 border-b border-border/50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-primary tracking-tight">Friday</h1>
          <p className="mt-2 sm:mt-3 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground">
            Tu amigable asistente de IA para obtener información rápida y concisa.
          </p>
          <DateTimeDisplay />
        </div>
      </header>
      <main className="flex-grow">
        <FridayClient />
      </main>
      <footer className="py-4 text-center text-sm text-muted-foreground">
        <p>Desarrollado por GenAI</p>
      </footer>
    </div>
  );
}
