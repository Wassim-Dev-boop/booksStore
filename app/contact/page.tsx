export default function Page() {
  return (
    <main className="min-h-screen bg-[#faf7f2] text-neutral-900">
      <section className="mx-auto max-w-6xl px-6 py-20">
        <a href="/" className="font-bold text-orange-700">← Retour à l'accueil</a>
        <div className="mt-8 grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="font-bold uppercase tracking-widest text-orange-700">BookWorld</p>
            <h1 className="mt-3 text-5xl font-black">Contact</h1>
            <p className="mt-5 text-lg leading-8 text-neutral-600">Contactez l'équipe pour une question, une suggestion ou une collaboration.</p>
          </div>
          <img src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1200&q=80" alt="Contact" className="h-96 w-full rounded-[2rem] object-cover shadow-xl" />
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
            <li className="rounded-2xl bg-white p-5 shadow-sm">contact@bookworld.example</li>
            <li className="rounded-2xl bg-white p-5 shadow-sm">Partenariats</li>
            <li className="rounded-2xl bg-white p-5 shadow-sm">Suggestions de livres</li>
        </ul>
      </section>
    </main>
  );
}
