export default function Page() {
  return (
    <main className="min-h-screen bg-[#faf7f2] text-neutral-900">
      <section className="mx-auto max-w-6xl px-6 py-20">
        <a href="/" className="font-bold text-orange-700">← Retour à l'accueil</a>
        <div className="mt-8 grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="font-bold uppercase tracking-widest text-orange-700">BookWorld</p>
            <h1 className="mt-3 text-5xl font-black">Catégories</h1>
            <p className="mt-5 text-lg leading-8 text-neutral-600">Explorez les livres par thèmes pour trouver plus facilement votre prochaine lecture.</p>
          </div>
          <img src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80" alt="Catégories" className="h-96 w-full rounded-[2rem] object-cover shadow-xl" />
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
            <li className="rounded-2xl bg-white p-5 shadow-sm">Fiction et romans</li>
            <li className="rounded-2xl bg-white p-5 shadow-sm">Business et finance</li>
            <li className="rounded-2xl bg-white p-5 shadow-sm">Science et technologie</li>
        </ul>
      </section>
    </main>
  );
}
