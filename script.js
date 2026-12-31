/* The World of EVOL — Trilingual EN / ES / IT Switcher, Catalog Filter & Mobile Nav */

(function () {
  const translations = {
    en: {
      nav_phil: "Philosophy",
      nav_art: "Art Salon",
      nav_pict: "Pictorialism",
      nav_books: "Publications",
      nav_eco: "2027 Vision",
      nav_about: "Biography",
      nav_contact: "Connect",
      hero_eyebrow: "Jovida Álvarez Díaz, creator of “The World of EVOL by Jovida AD”",
      hero_title: "The World of EVOL by Jovida AD",
      hero_sub: "Elegance · Virtue · Opus · Love",
      hero_lead:
        "An international cultural house uniting Neoclassical abstract digital art, bilingual Kindle literature, architectural thinking, and disciplined stewardship—grounded in the equilibrium of analytical logic and human emotion.",
      hero_btn_art: "Enter the Art Salon",
      hero_btn_books: "Explore Published Works",
      cred_1: "Featured Artist, The Art of Elysium",
      cred_2: "Published on Amazon Kindle (EN & ES)",
      cred_3: "Fluent in English, Español & Italiano",
      phil_eyebrow: "Intellectual Philosophy",
      phil_heading: "The Architecture of EVOL",
      phil_intro:
        "Born from real loss and shaped by multidisciplinary study across Mexico, the United States, and Italy, EVOL bridges artistic beauty with operational rigor—teaching that the finest decisions emerge when logic and emotion govern in balance.",
      art_eyebrow: "2027 Digital Art Collection · The Art of Elysium #27",
      art_heading: "The 2027 Digital Art Salon",
      art_intro:
        "Original Art Deco and Neoclassical celestial illustrations by Jovida Álvarez Díaz—honored as Featured Artist #27 with The Art of Elysium. Click any artwork to inspect it full-screen.",
      pict_eyebrow: "Portfolio Dedication · Nine-Year Retrospective (2018–2027)",
      pict_title: "Modern Pictorialism & Art Deco: La Jolla to Pebble Beach",
      pict_desc:
        "Explore 80 curated plates across a nine-year timeline of California coastal serenity, architectural watercolor & ink cityscapes, elevated culinary salons, and Art Nouveau & Art Deco couture—original photographs elevated into museum-grade fine art.",
      pict_cta: "Enter the 9-Year Pictorialism Portfolio →",
      books_eyebrow: "Published Catalog · Amazon Kindle",
      books_heading: "Literary Publications",
      books_intro:
        "Six connected English and Spanish editions uniting personal rebuilding, Renaissance literary fiction, symbolic codices, and foundational real estate doctrine.",
      filter_all: "All Works (6)",
      filter_en: "English (4)",
      filter_es: "Español (2)",
      buy_amazon: "Read on Amazon →",
      eco_eyebrow: "2027 Roadmap · Evolving Vision",
      eco_heading: "The Evolving EVOL Ecosystem",
      eco_intro:
        "An interdisciplinary creative and intellectual roadmap connecting architecture, editorial publishing, fine art, culture, responsible technology, and humanitarian impact.",
      about_eyebrow: "Official Biography",
      about_heading: "Jovida Álvarez Díaz",
      contact_eyebrow: "Correspondence",
      contact_heading: "Connect with the Studio",
      contact_intro:
        "Direct correspondence is open for exhibition curators, collectors, editorial & literary press, speaking invitations, and collaborations."
    },
    es: {
      nav_phil: "Filosofía",
      nav_art: "Salón de Arte",
      nav_pict: "Pictorialismo",
      nav_books: "Publicaciones",
      nav_eco: "Visión 2027",
      nav_about: "Biografía",
      nav_contact: "Conectar",
      hero_eyebrow: "Jovida Álvarez Díaz, creadora de “The World of EVOL by Jovida AD”",
      hero_title: "The World of EVOL by Jovida AD",
      hero_sub: "Elegancia · Virtud · Opus · Amor",
      hero_lead:
        "Una casa cultural internacional que une el arte digital abstracto neoclásico, la literatura bilingüe en Kindle, el pensamiento arquitectónico y la dirección ética—anclada en el equilibrio entre lógica analítica y emoción humana.",
      hero_btn_art: "Entrar al Salón de Arte",
      hero_btn_books: "Explorar Publicaciones",
      cred_1: "Artista Destacada, The Art of Elysium",
      cred_2: "Publicados en Amazon Kindle (EN y ES)",
      cred_3: "Fluida en Inglés, Español e Italiano",
      phil_eyebrow: "Filosofía Intelectual",
      phil_heading: "La Arquitectura de EVOL",
      phil_intro:
        "Nacido de pérdidas reales y formado entre México, Estados Unidos e Italia, EVOL une la belleza artística con el rigor operativo: las mejores decisiones surgen cuando la lógica y la emoción gobiernan en equilibrio.",
      art_eyebrow: "Colección de Arte Digital 2027 · The Art of Elysium #27",
      art_heading: "El Salón de Arte Digital 2027",
      art_intro:
        "Ilustraciones celestiales Art Déco y neoclásicas de Jovida Álvarez Díaz—reconocida como Artista Destacada #27 en The Art of Elysium.",
      pict_eyebrow: "Dedicatoria del Portafolio · Retrospectiva de 9 Años (2018–2027)",
      pict_title: "Pictorialismo Moderno y Art Déco: De La Jolla a Pebble Beach",
      pict_desc:
        "Explora 80 obras curadas en una cronología de nueve años: serenidad costera de California, acuarelas arquitectónicas, salones gastronómicos elevados y alta costura Art Nouveau y Art Déco.",
      pict_cta: "Entrar al Portafolio de 9 Años →",
      books_eyebrow: "Catálogo Publicado · Amazon Kindle",
      books_heading: "Publicaciones Literarias",
      books_intro:
        "Seis ediciones conectadas en inglés y español que unen reconstrucción personal, novela literaria renacentista, códices simbólicos y doctrina inmobiliaria.",
      filter_all: "Todas las Obras (6)",
      filter_en: "Inglés (4)",
      filter_es: "Español (2)",
      buy_amazon: "Ver en Amazon →",
      eco_eyebrow: "Hoja de Ruta 2027 · Visión en Evolución",
      eco_heading: "El Ecosistema EVOL en Evolución",
      eco_intro:
        "Una hoja de ruta interdisciplinaria que conecta arquitectura, publicación editorial, arte digital, cultura, tecnología responsable e impacto humanitario.",
      about_eyebrow: "Biografía Oficial",
      about_heading: "Jovida Álvarez Díaz",
      contact_eyebrow: "Correspondencia",
      contact_heading: "Conecta con el Estudio",
      contact_intro:
        "Correspondencia abierta para curadores, coleccionistas, prensa editorial y literaria, conferencias y colaboraciones."
    },
    it: {
      nav_phil: "Filosofia",
      nav_art: "Salone d'Arte",
      nav_pict: "Pittorialismo",
      nav_books: "Pubblicazioni",
      nav_eco: "Visione 2027",
      nav_about: "Biografia",
      nav_contact: "Contatti",
      hero_eyebrow: "Jovida Álvarez Díaz, creatrice di “The World of EVOL by Jovida AD”",
      hero_title: "The World of EVOL by Jovida AD",
      hero_sub: "Eleganza · Virtù · Opus · Amore",
      hero_lead:
        "Una casa culturale internazionale che unisce arte digitale neoclassica astratta, letteratura bilingue su Kindle, visione architettonica e responsabilità etica—fondata sull'equilibrio tra logica analitica ed emozione umana.",
      hero_btn_art: "Entra nel Salone d'Arte",
      hero_btn_books: "Esplora le Opere",
      cred_1: "Artista Selezionata #27, The Art of Elysium",
      cred_2: "Pubblicati su Amazon Kindle (EN e ES)",
      cred_3: "Fluente in Inglese, Spagnolo e Italiano",
      phil_eyebrow: "Filosofia Intellettuale",
      phil_heading: "L'Architettura di EVOL",
      phil_intro:
        "Nato da perdite reali e nutrito dall'incontro tra Messico, Stati Uniti e Italia, EVOL unisce bellezza artistica e rigore operativo: le decisioni migliori nascono quando logica ed emozione sono in equilibrio.",
      art_eyebrow: "Ricerca Visiva ed Esposizioni",
      art_heading: "Il Salone d'Arte Digitale",
      art_intro:
        "Pittura digitale, geometria sacra, architettura classica e narrazione storica—riconosciuta come Featured Artist #27 presso The Art of Elysium.",
      pict_eyebrow: "Dedica del Portfolio · Retrospettiva di 9 Anni (2018–2027)",
      pict_title: "Pittorialismo Moderno e Art Déco: Da La Jolla a Pebble Beach",
      pict_desc:
        "Esplora 80 tavole curate lungo nove anni tra costa californiana, acquerelli architettonici, alta gastronomia e couture Art Nouveau e Art Déco.",
      pict_cta: "Entra nel Portfolio di 9 Anni →",
      books_eyebrow: "Catalogo Pubblicato · Amazon Kindle",
      books_heading: "Pubblicazioni Letterarie",
      books_intro:
        "Sei edizioni collegate in inglese e spagnolo tra ricostruzione personale, narrativa ispirata al Rinascimento, codici simbolici e dottrina immobiliare.",
      filter_all: "Tutte le Opere (6)",
      filter_en: "Inglese (4)",
      filter_es: "Spagnolo (2)",
      buy_amazon: "Leggi su Amazon →",
      eco_eyebrow: "Prospettiva 2027 · Visione in Evoluzione",
      eco_heading: "L'Ecosistema EVOL in Evoluzione",
      eco_intro:
        "Una visione interdisciplinare che collega architettura, editoria, arte digitale, cultura, tecnologia etica e iniziative umanitarie.",
      about_eyebrow: "Biografia Ufficiale",
      about_heading: "Jovida Álvarez Díaz",
      contact_eyebrow: "Corrispondenza",
      contact_heading: "Contatta lo Studio",
      contact_intro:
        "Corrispondenza diretta aperta per curatori, collezionisti, stampa culturale, conferenze e collaborazioni."
    }
  };

  const langButtons = document.querySelectorAll(".lang-btn");
  function setLanguage(lang) {
    const dict = translations[lang] || translations.en;
    document.documentElement.lang = lang;
    langButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.lang === lang ? "true" : "false");
    });
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
  }

  langButtons.forEach((btn) => btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));

  const filterButtons = document.querySelectorAll(".filter-btn");
  const bookCards = document.querySelectorAll(".book-card");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter;
      filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      bookCards.forEach((card) => {
        card.hidden = !(target === "all" || card.dataset.lang === target);
      });
    });
  });

  const menuBtn = document.getElementById("mobile-menu-btn");
  const nav = document.getElementById("main-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Interactive Fullscreen Artwork Lightbox
  const lightbox = document.getElementById("art-lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbTitle = document.getElementById("lightbox-title");
  const lbDesc = document.getElementById("lightbox-desc");
  const lbClose = document.getElementById("lightbox-close");

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-lightbox-src]").forEach((frame) => {
    frame.setAttribute("tabindex", "0");
    frame.setAttribute("role", "button");
    const open = () => {
      if (!lightbox || !lbImg) return;
      lbImg.src = frame.dataset.lightboxSrc;
      lbImg.alt = frame.dataset.lightboxTitle || "Artwork by Jovida Álvarez Díaz";
      if (lbTitle) lbTitle.textContent = frame.dataset.lightboxTitle || "";
      if (lbDesc) lbDesc.textContent = frame.dataset.lightboxCaption || "";
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
    };
    frame.addEventListener("click", open);
    frame.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
})();
