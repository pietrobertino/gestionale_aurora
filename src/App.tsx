// Esempio in src/App.jsx
export default function App() {
  return (
    <main className="min-h-screen p-4 md:p-8 lg:p-12">
      {/* Usa il font-display, il colore custom e le classi responsive */}
      <h1 className="font-display text-2xl xs:text-3xl md:text-5xl text-brand">
        Setup Completato
      </h1>
      <p className="mt-4 text-base md:text-lg text-slate-600">
        Stili globali, font e breakpoint responsive funzionano su tutta l'app.
      </p>
    </main>
  )
}