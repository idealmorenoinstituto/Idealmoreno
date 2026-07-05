const STORAGE_KEY = "ideal-moreno-content";

const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/ideal_moreno/",
  facebook: "#facebook-ideal-moreno",
  whatsapp: "https://wa.me/5491164049329",
};

const IDEAL_LINKS = {
  avellaneda: "https://www.idealavellaneda.com.ar/",
  bahia: "https://www.idealbahiablanca.com.ar/",
  quilmes: "https://www.idealquilmes.com.ar/",
  lanus: "https://www.instagram.com/idealanus/",
  matanza: "https://www.idealmatanza.org.ar/",
  inicio: "#inicio",
};

const MAPS_QUERY = "Sanabria+942,+Moreno,+Buenos+Aires,+Argentina";
const DIRECTIONS_LINK = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;

const defaultContent = {
  areas: [
    {
      title: "Identidad local, participación ciudadana y comunidad organizada",
      description:
        "Promueve el sentido de pertenencia morenense, la participación ciudadana activa y la organización comunitaria como herramientas para transformar la realidad local. Genera espacios de encuentro, debate y acción colectiva para abordar problemáticas, demandas, proyectos y sueños de la comunidad, trabajando de forma transversal con otras comisiones.",
    },
    {
      title: "Géneros, Nuevas Masculinidades y Diversidad sexual",
      description:
        "Trabaja para construir una comunidad con igualdad de géneros, respeto por la diversidad y vínculos libres de violencias. Promueve debates, talleres, campañas y redes de acompañamiento sobre feminismos populares, diversidad sexual, derechos conquistados y nuevas masculinidades, incorporando esta mirada de forma transversal en todas las áreas del Instituto.",
    },
    {
      title: "Derechos Humanos, acceso a la justicia y Democracia",
      description:
        "Promueve el ejercicio pleno de los derechos individuales y colectivos, el acceso a la justicia y la participación democrática. Brinda orientación, acompañamiento y formación ciudadana, articulando con instituciones locales y mesas de trabajo sobre ciclo de vida, migrantes, economía, empleo y cooperativismo para fortalecer una comunidad más justa, solidaria y democrática.",
    },
    {
      title: "Ambiente",
      description:
        "Impulsa un ambientalismo popular con justicia social, entendiendo el ambiente como parte del derecho a vivir dignamente. Desarrolla proyectos de educación ambiental, cuidado del agua y el suelo, reforestación, manejo integral de residuos, prevención de la contaminación y propuestas de políticas públicas con participación comunitaria.",
    },
    {
      title: "Salud, habitad y desarrollo comunitario",
      description:
        "Aborda la salud como un derecho humano integral, ligado al territorio, el ambiente y las condiciones de vida. Promueve prevención, formación, acompañamiento y redes institucionales mediante consejería en salud, trabajo sobre discapacidad, consumos problemáticos, hábitat y vivienda, fortaleciendo cuidados comunitarios y políticas públicas participativas.",
    },
    {
      title: "Educación, cultura y deporte",
      description:
        "Concibe la educación, la cultura y el deporte como derechos y herramientas de transformación social. Impulsa experiencias de educación popular, talleres comunitarios y acciones contra la desigualdad educativa; promueve la cultura como identidad, memoria, resistencia y creatividad; y fortalece el deporte como espacio de inclusión, bienestar, valores y organización comunitaria, articulando con escuelas, clubes, centros culturales y organizaciones barriales.",
    },
  ],
  news: [
    {
      title: "Torneo de fútbol juvenil 2024",
      category: "Publicación",
      date: "2026-05-10",
      summary: "Una jornada a puro deporte, compañerismo y diversión.",
      image:
        "https://commons.wikimedia.org/wiki/Special:Redirect/file/Plaza%20San%20Mart%C3%ADn%20-%20panoramio%20(4).jpg",
      link: "#",
    },
    {
      title: "Jornada de ambientación",
      category: "Institucional",
      date: "2026-04-25",
      summary: "Plantamos futuro en comunidad con actividades para todas las edades.",
      image:
        "https://commons.wikimedia.org/wiki/Special:Redirect/file/Estaci%C3%B3n%20Moreno.jpg",
      link: "#",
    },
    {
      title: "Taller de escritura creativa",
      category: "Formación",
      date: "2026-04-15",
      summary: "Exploramos ideas y damos forma a nuevas historias.",
      image:
        "https://commons.wikimedia.org/wiki/Special:Redirect/file/Moreno%2C%20Buenos%20Aires%20Province%2C%20Argentina%20-%20panoramio%20%28226%29.jpg",
      link: "#",
    },
  ],
  workshops: [
    {
      title: "Taller de herramientas digitales para organizaciones",
      date: "Sábado 6 de junio | 10:00 hs",
      place: "Moreno centro",
      description:
        "Uso práctico de formularios, redes sociales y piezas de comunicación para actividades barriales.",
      formUrl: "https://forms.gle/",
    },
    {
      title: "Introducción a la gestión de proyectos comunitarios",
      date: "Miércoles 17 de junio | 18:00 hs",
      place: "Modalidad híbrida",
      description:
        "Planificación, objetivos, cronograma y seguimiento para iniciativas sociales y educativas.",
      formUrl: "https://forms.gle/",
    },
  ],
};

function loadLocalContent() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

async function getContent() {
  const local = loadLocalContent();
  if (local) return local;

  try {
    const response = await fetch("data/content.json");
    if (response.ok) return await response.json();
  } catch {
    return defaultContent;
  }

  return defaultContent;
}

function formatDate(dateString) {
  if (!dateString) return "";
  const date = new Date(`${dateString}T12:00:00`);
  return new Intl.DateTimeFormat("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function renderSocialLinks() {
  document.querySelectorAll("[data-social-instagram]").forEach((link) => {
    link.href = SOCIAL_LINKS.instagram;
  });
  document.querySelectorAll("[data-social-facebook]").forEach((link) => {
    link.href = SOCIAL_LINKS.facebook;
  });
  document.querySelectorAll("[data-social-whatsapp]").forEach((link) => {
    link.href = SOCIAL_LINKS.whatsapp;
  });
}

function renderIdealLinks() {
  document.querySelectorAll("[data-ideal-link]").forEach((link) => {
    const key = link.dataset.idealLink;
    link.href = IDEAL_LINKS[key] || "#";
  });
}

function renderMapLinks() {
  document.querySelectorAll("[data-directions-link]").forEach((link) => {
    link.href = DIRECTIONS_LINK;
  });
}

function createNewsCard(item, index) {
  return `
    <article class="news-card" data-news-card="${index}">
      <img src="${item.image}" alt="" loading="lazy" />
      <div>
        <p class="card-meta">${item.category} · ${formatDate(item.date)}</p>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        <button class="news-open-button" type="button" data-news-open="${index}">Abrir noticia</button>
      </div>
    </article>
  `;
}

let currentNewsItems = [];

function renderPublicSite(content) {
  currentNewsItems = content.news || [];
  const areas = document.querySelector("[data-areas]");
  const news = document.querySelector("[data-news]");
  const homeNews = document.querySelector("[data-home-news]");
  const workshops = document.querySelector("[data-workshops]");

  if (areas) {
    areas.innerHTML = `
      <div class="area-commission-list standalone">
        ${content.areas
          .map(
            (area) => `
              <article class="area-commission-card">
                <h3>${area.title}</h3>
                <p>${area.description || "Próximamente se agregará la información de esta comisión."}</p>
              </article>
            `,
          )
          .join("")}
      </div>
    `;
  }

  if (homeNews) {
    homeNews.innerHTML = content.news.slice(0, 3).map(createNewsCard).join("");
  }

  if (news) {
    news.innerHTML = content.news.map(createNewsCard).join("");
  }

  if (workshops) {
    workshops.innerHTML = content.workshops
      .map(
        (item) => `
          <article class="workshop-card">
            <div>
              <p class="card-meta">${item.date}</p>
              <h3>${item.title}</h3>
              <p>${item.description}</p>
              <small>${item.place}</small>
            </div>
            <a class="button button-primary" href="${item.formUrl}" target="_blank" rel="noreferrer">
              Inscribirme
            </a>
          </article>
        `,
      )
      .join("");
  }
}

function openNewsModal(index) {
  const item = currentNewsItems[index];
  const modal = document.querySelector("[data-news-modal]");
  if (!item || !modal) return;

  modal.querySelector("[data-news-modal-image]").src = item.image || "";
  modal.querySelector("[data-news-modal-meta]").textContent = `${item.category} · ${formatDate(item.date)}`;
  modal.querySelector("[data-news-modal-title]").textContent = item.title || "";
  modal.querySelector("[data-news-modal-summary]").textContent = item.summary || "";

  const link = modal.querySelector("[data-news-modal-link]");
  if (item.useLink && item.link && item.link !== "#") {
    link.hidden = false;
    link.href = item.link;
    link.textContent = item.linkLabel || "Ver más";
  } else {
    link.hidden = true;
    link.removeAttribute("href");
  }

  modal.hidden = false;
  document.body.classList.add("modal-open");
}

function closeNewsModal() {
  const modal = document.querySelector("[data-news-modal]");
  if (!modal) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
}

function getPageFromHash() {
  const page = window.location.hash.replace("#", "");
  return page || "inicio";
}

function showPage(page) {
  const availablePages = [...document.querySelectorAll("[data-view]")].map((view) => view.dataset.view);
  const nextPage = availablePages.includes(page) ? page : "inicio";

  document.querySelectorAll("[data-view]").forEach((view) => {
    view.hidden = view.dataset.view !== nextPage;
  });

  document.querySelectorAll("[data-page-link]").forEach((link) => {
    const isActive = link.getAttribute("href") === `#${nextPage}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initNavigation() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");

  toggle?.addEventListener("click", () => {
    nav.classList.toggle("is-open");
    toggle.classList.toggle("is-active");
  });

  document.querySelectorAll("[data-page-link]").forEach((link) => {
    link.addEventListener("click", () => {
      nav?.classList.remove("is-open");
      toggle?.classList.remove("is-active");
    });
  });

  window.addEventListener("hashchange", () => showPage(getPageFromHash()));
  showPage(getPageFromHash());
}

function initNewsModal() {
  document.addEventListener("click", (event) => {
    const openButton = event.target.closest("[data-news-open]");
    if (openButton) openNewsModal(Number(openButton.dataset.newsOpen));

    if (event.target.closest("[data-news-modal-close]")) closeNewsModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNewsModal();
  });
}

function initForms() {
  const contactForm = document.querySelector("[data-contact-form]");
  const note = document.querySelector("[data-form-note]");
  const newsletter = document.querySelector("[data-newsletter-form]");

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(data.get("subject"));
    const body = encodeURIComponent(
      `Nombre: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`,
    );
    window.location.href = `mailto:idealmoreno.instituto@gmail.com?subject=${subject}&body=${body}`;
    note.textContent = "Se abrió tu cliente de correo para completar el envío.";
  });

  newsletter?.addEventListener("submit", (event) => {
    event.preventDefault();
    newsletter.reset();
    newsletter.querySelector("input").placeholder = "Gracias por sumarte";
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  initNavigation();
  initForms();
  initNewsModal();
  renderSocialLinks();
  renderIdealLinks();
  renderMapLinks();
  renderPublicSite(await getContent());
});
