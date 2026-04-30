const pages = [
  {
    title: "Accueil",
    path: "/",
    desc: "Une page d'accueil moderne avec présentation du site, recommandations, photos et accès rapide aux contenus principaux.",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=900&q=80",
    tags: ["Présentation", "Lecture", "Découverte"],
  },
  {
    title: "Articles",
    path: "/articles",
    desc: "Conseils de lecture, sélections, guides et contenus éditoriaux réguliers.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    tags: ["Blog", "Guides", "Conseils"],
  },
  {
    title: "Résumés de livres",
    path: "/resumes",
    desc: "Des résumés clairs pour comprendre rapidement les idées importantes d'un livre.",
    image: "https://images.unsplash.com/photo-1455885666463-9b5cdda2a382?auto=format&fit=crop&w=900&q=80",
    tags: ["Résumé", "Idées clés", "Rapide"],
  },
  {
    title: "Catégories",
    path: "/categories",
    desc: "Une organisation par thèmes : fiction, business, technologie, santé, histoire et science.",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80",
    tags: ["Fiction", "Business", "Science"],
  },
  {
    title: "Meilleurs livres",
    path: "/meilleurs-livres",
    desc: "Des classements éditoriaux pour trouver les meilleurs livres selon vos objectifs.",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80",
    tags: ["Top livres", "Classement", "Sélection"],
  },
  {
    title: "À propos",
    path: "/a-propos",
    desc: "La mission du site, la ligne éditoriale et la manière dont les contenus sont choisis.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
    tags: ["Mission", "Équipe", "Confiance"],
  },
  {
    title: "Contact",
    path: "/contact",
    desc: "Une page pour permettre aux visiteurs, partenaires ou annonceurs de contacter l'équipe.",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=900&q=80",
    tags: ["Support", "Partenariat", "Message"],
  },
  {
    title: "Confidentialité",
    path: "/confidentialite",
    desc: "Informations sur les données, cookies, outils d'analyse et publicités.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80",
    tags: ["Données", "Cookies", "Publicité"],
  },
];

const featuredBooks = [
  {
    title: "Romans incontournables",
    desc: "Des histoires puissantes, modernes et classiques pour enrichir vos moments de lecture.",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Développement personnel",
    desc: "Des ouvrages pour améliorer vos habitudes, votre productivité et votre confiance.",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Business & finance",
    desc: "Comprendre l'entrepreneuriat, l'argent, la stratégie et les idées qui changent le monde.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80",
  },
];

const categories = [
  ["Fiction", "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=700&q=80"],
  ["Science", "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=700&q=80"],
  ["Histoire", "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=700&q=80"],
  ["Technologie", "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80"],
  ["Santé & bien-être", "https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&w=700&q=80"],
  ["Voyage", "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80"],
];

const articles = [
  {
    title: "Comment lire plus sans se forcer",
    desc: "Des méthodes simples pour créer une vraie routine de lecture, même avec peu de temps.",
    image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "5 livres pour commencer le business",
    desc: "Une sélection claire pour comprendre les bases de l'argent, du marketing et de la vente.",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Pourquoi les résumés sont utiles",
    desc: "Lire un résumé permet de découvrir rapidement les idées principales avant d'acheter un livre.",
    image: "https://images.unsplash.com/photo-1455885666463-9b5cdda2a382?auto=format&fit=crop&w=900&q=80",
  },
];

const readingGuides = [
  "Créer une routine de lecture de 20 minutes par jour",
  "Choisir un livre selon son objectif personnel",
  "Prendre des notes utiles pendant la lecture",
  "Comparer plusieurs résumés avant d'acheter un livre",
  "Alterner livres courts et livres plus profonds",
  "Construire une bibliothèque personnelle utile",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf7f2] text-neutral-900">
      <header className="sticky top-0 z-30 border-b border-black/10 bg-[#faf7f2]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="text-2xl font-black tracking-tight">BookWorld</div>
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#pages" className="hover:text-orange-700">Pages</a>
            <a href="#categories" className="hover:text-orange-700">Catégories</a>
            <a href="#guides" className="hover:text-orange-700">Guides</a>
            <a href="#articles" className="hover:text-orange-700">Articles</a>
            <a href="#newsletter" className="hover:text-orange-700">Newsletter</a>
          </nav>
          <a href="#articles" className="rounded-full bg-neutral-950 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-orange-700">
            Explorer
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1800&q=80"
            alt="Bibliothèque remplie de livres"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-24 md:grid-cols-2 md:py-32">
          <div>
            <p className="mb-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-sm">
              Lectures • Résumés • Recommandations
            </p>
            <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Découvrez de meilleurs livres, plus rapidement.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-700">
              BookWorld vous aide à choisir vos prochaines lectures avec des sélections, des résumés simples et des conseils pratiques pour lire plus intelligemment.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#categories" className="rounded-full bg-orange-700 px-7 py-3 font-bold text-white shadow-lg shadow-orange-700/20 hover:bg-orange-800">
                Voir les catégories
              </a>
              <a href="#newsletter" className="rounded-full bg-white px-7 py-3 font-bold shadow-sm hover:bg-neutral-100">
                Recevoir les nouveautés
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80" alt="Salle de bibliothèque" className="h-72 rounded-3xl object-cover shadow-2xl" />
            <img src="https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=800&q=80" alt="Personne lisant un livre" className="mt-12 h-72 rounded-3xl object-cover shadow-2xl" />
          </div>
        </div>
      </section>

      <section id="pages" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="font-bold uppercase tracking-widest text-orange-700">Structure du site</p>
            <h2 className="mt-2 text-4xl font-black">Pages principales</h2>
          </div>
          <p className="max-w-xl leading-8 text-neutral-600">
            Un site plus complet inspire davantage confiance. Ces pages donnent une vraie structure éditoriale au projet.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pages.map((page) => (
            <article key={page.path} className="group overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative h-48 overflow-hidden">
                <img src={page.image} alt={page.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-orange-700">
                  {page.path}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-black">{page.title}</h3>
                <p className="mt-3 text-sm leading-6 text-neutral-600">{page.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {page.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-800">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <div className="text-4xl font-black text-orange-700">120+</div>
            <p className="mt-2 font-semibold">Recommandations de livres</p>
          </div>
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <div className="text-4xl font-black text-orange-700">35+</div>
            <p className="mt-2 font-semibold">Résumés faciles à lire</p>
          </div>
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <div className="text-4xl font-black text-orange-700">8</div>
            <p className="mt-2 font-semibold">Pages éditoriales</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="font-bold uppercase tracking-widest text-orange-700">Sélection</p>
            <h2 className="mt-2 text-4xl font-black">Livres à découvrir</h2>
          </div>
          <p className="hidden max-w-md text-neutral-600 md:block">
            Une sélection variée pour inspirer vos prochaines lectures, quel que soit votre niveau.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featuredBooks.map((book) => (
            <article key={book.title} className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <img src={book.image} alt={book.title} className="h-64 w-full object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-black">{book.title}</h3>
                <p className="mt-3 leading-7 text-neutral-600">{book.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-6 py-16">
        <p className="font-bold uppercase tracking-widest text-orange-700">Explorer</p>
        <h2 className="mt-2 text-4xl font-black">Catégories populaires</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(([name, image]) => (
            <a key={name} href="#articles" className="group relative h-64 overflow-hidden rounded-3xl bg-neutral-900 shadow-sm">
              <img src={image} alt={name} className="h-full w-full object-cover opacity-75 transition duration-500 group-hover:scale-110 group-hover:opacity-55" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 p-6 text-white">
                <h3 className="text-2xl font-black">{name}</h3>
                <p className="mt-2 text-sm text-white/80">Découvrir les meilleurs contenus</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="guides" className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 rounded-[2rem] bg-white p-8 shadow-sm md:grid-cols-2 md:p-12">
          <div>
            <p className="font-bold uppercase tracking-widest text-orange-700">Guides pratiques</p>
            <h2 className="mt-3 text-4xl font-black">Listes enrichies pour aider les visiteurs</h2>
            <p className="mt-5 leading-8 text-neutral-600">
              Ces listes donnent du contenu utile à la page, améliorent l'expérience utilisateur et rendent le site moins vide.
            </p>
            <img
              src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=1000&q=80"
              alt="Carnet, livre et café"
              className="mt-8 h-72 w-full rounded-3xl object-cover"
            />
          </div>
          <div className="grid gap-4">
            {readingGuides.map((guide, index) => (
              <div key={guide} className="flex gap-4 rounded-2xl bg-[#faf7f2] p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-700 font-black text-white">
                  {index + 1}
                </div>
                <div>
                  <h3 className="font-black">{guide}</h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">
                    Un conseil simple à appliquer pour mieux lire, mieux retenir et choisir des livres plus adaptés.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="articles" className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-[2rem] bg-neutral-950 p-8 text-white md:p-12">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="font-bold uppercase tracking-widest text-orange-400">Magazine</p>
              <h2 className="mt-2 text-4xl font-black">Derniers articles</h2>
            </div>
            <p className="max-w-lg text-white/70">
              Des articles courts, utiles et faciles à lire pour vous aider à choisir vos prochains livres.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {articles.map((article) => (
              <article key={article.title} className="overflow-hidden rounded-3xl bg-white/10 backdrop-blur">
                <img src={article.image} alt={article.title} className="h-56 w-full object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-black">{article.title}</h3>
                  <p className="mt-3 leading-7 text-white/70">{article.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-sm md:grid-cols-2">
          <img src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=80" alt="Rayons de livres" className="h-full min-h-[420px] w-full object-cover" />
          <div className="p-8 md:p-12">
            <p className="font-bold uppercase tracking-widest text-orange-700">Pourquoi BookWorld ?</p>
            <h2 className="mt-3 text-4xl font-black">Un site simple, propre et prêt pour la monétisation.</h2>
            <p className="mt-5 leading-8 text-neutral-600">
              Ce modèle donne une vraie apparence de site éditorial : contenu, catégories, images, articles et newsletter.
            </p>
            <ul className="mt-6 space-y-3 text-neutral-700">
              <li>✓ Design responsive pour mobile et ordinateur</li>
              <li>✓ Beaucoup d'images libres via Unsplash</li>
              <li>✓ Structure claire pour ajouter des articles</li>
              <li>✓ Compatible avec Next.js et Vercel</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="newsletter" className="mx-auto max-w-4xl px-6 py-20 text-center">
        <p className="font-bold uppercase tracking-widest text-orange-700">Newsletter</p>
        <h2 className="mt-3 text-4xl font-black">Recevez les meilleures recommandations</h2>
        <p className="mx-auto mt-4 max-w-2xl leading-8 text-neutral-600">
          Inscrivez-vous pour recevoir des sélections de livres, des résumés et des conseils de lecture directement par e-mail.
        </p>
        <form className="mx-auto mt-8 flex max-w-xl flex-col gap-3 rounded-full bg-white p-2 shadow-sm sm:flex-row">
          <input type="email" placeholder="Votre adresse e-mail" className="min-w-0 flex-1 rounded-full px-5 py-3 outline-none" />
          <button className="rounded-full bg-orange-700 px-7 py-3 font-bold text-white hover:bg-orange-800" type="button">
            S'inscrire
          </button>
        </form>
      </section>

      <footer className="border-t border-black/10 px-6 py-8 text-center text-sm text-neutral-600">
        © 2026 BookWorld. Tous droits réservés.
      </footer>
    </main>
  );
}
