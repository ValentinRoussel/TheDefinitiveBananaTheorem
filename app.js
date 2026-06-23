const iconPaths = {
  "Algebra": `<polygon points="25,3 45,14 45,37 25,48 5,37 5,14"/><polygon points="25,9 39,17 39,34 25,42 11,34 11,17"/><path d="M25 3v45M5 14l40 23M45 14L5 37"/>`,
  "Analysis": `<path d="M5 43V7M3 39h44"/><path d="M7 36c8-1 8-24 17-24s7 22 22 8"/><path d="M8 31l9-10 8 3 10-13" stroke-dasharray="2 3"/>`,
  "Geometry": `<circle cx="25" cy="25" r="20"/><ellipse cx="25" cy="25" rx="8" ry="20"/><path d="M5 25h40M25 5v40"/><circle cx="25" cy="11" r="2" fill="currentColor"/>`,
  "Topology": `<ellipse cx="25" cy="25" rx="21" ry="13"/><ellipse cx="25" cy="25" rx="14" ry="7"/><path d="M8 20c8 5 26 5 34 0M8 30c8-5 26-5 34 0" stroke-dasharray="2 2"/>`,
  "Probability": `<g fill="currentColor" stroke="none">${[[25,5],[15,12],[35,12],[7,22],[20,22],[30,22],[43,22],[12,34],[25,34],[38,34],[25,45]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2"/>`).join("")}</g><path d="M25 5L7 22l18 23 18-23z" stroke-dasharray="2 3"/>`,
  "Logic": `<path d="M9 14h15c10 0 16 5 16 12s-6 12-16 12H9z"/><path d="M4 18h8M4 33h8M40 26h7"/>`,
  "Number Theory": `<g fill="currentColor" stroke="none">${Array.from({length:16},(_,i)=>`<circle cx="${8+(i%4)*12}" cy="${8+Math.floor(i/4)*12}" r="2"/>`).join("")}</g>`,
  "Applied Mathematics": `<path d="M5 43V7M3 39h44"/><path d="M6 29c5-22 11-22 17 0s12 22 23-8"/><path d="M6 20c8 3 13 3 19 0s12-3 21 0" stroke-dasharray="2 3"/>`,
  "Optimization": `<circle cx="25" cy="25" r="21"/><circle cx="25" cy="25" r="16"/><circle cx="25" cy="25" r="11"/><circle cx="25" cy="25" r="6"/><path d="M25 3v44M3 25h44"/>`,
  "Differential Equations": `<path d="M5 43V7M3 39h44"/><path d="M6 33l8-8 8 5 8-13 8 12 9-7"/><path d="M6 15h41M14 7v36" opacity=".35" stroke-dasharray="2 3"/>`,
  "Numerical Analysis": `<path d="M5 43V7M3 39h44"/><path d="M8 35l7-12 8 6 8-17 12 10"/><g fill="currentColor" stroke="none"><circle cx="8" cy="35" r="2"/><circle cx="15" cy="23" r="2"/><circle cx="23" cy="29" r="2"/><circle cx="31" cy="12" r="2"/><circle cx="43" cy="22" r="2"/></g>`,
  "Signal Theory": `<path d="M3 25h8c3-18 6-18 9 0s6 18 9 0 6-18 9 0h9"/><path d="M4 12h43M4 38h43" opacity=".25" stroke-dasharray="2 3"/>`,
  "Mathematical Modeling": `<circle cx="10" cy="34" r="3"/><circle cx="25" cy="11" r="3"/><circle cx="41" cy="31" r="3"/><path d="M10 34l15-23 16 20zM7 42h37M7 42V7" />`,
  "Information Theory": `<rect x="5" y="8" width="40" height="34" rx="2"/><path d="M12 16h8M12 25h15M12 34h9M33 16h5M34 25h4M29 34h9"/><g fill="currentColor" stroke="none"><circle cx="25" cy="16" r="2"/><circle cx="32" cy="25" r="2"/><circle cx="25" cy="34" r="2"/></g>`,
  "Discrete Mathematics": `<path d="M10 12L25 7l15 10-5 22-22 2zM10 12l25 27M40 17L13 41M25 7v27"/><g fill="currentColor" stroke="none"><circle cx="10" cy="12" r="3"/><circle cx="25" cy="7" r="3"/><circle cx="40" cy="17" r="3"/><circle cx="35" cy="39" r="3"/><circle cx="13" cy="41" r="3"/><circle cx="25" cy="34" r="3"/></g>`,
  "Music": `<path d="M18 35V12l22-5v23"/><path d="M18 17l22-5"/><ellipse cx="12" cy="36" rx="6" ry="4"/><ellipse cx="34" cy="31" rx="6" ry="4"/>`,
  "Movies": `<rect x="6" y="12" width="38" height="29" rx="2"/><path d="M6 20h38M14 12l6 8M27 12l6 8M39 12l5 7M15 27l14 7-14 7z"/>`,
  "Others": `<circle cx="25" cy="25" r="20" stroke-dasharray="2 3"/><g fill="currentColor" stroke="none"><circle cx="14" cy="18" r="2"/><circle cx="30" cy="13" r="2"/><circle cx="37" cy="28" r="2"/><circle cx="20" cy="36" r="2"/></g><path d="M14 18l16-5 7 15-17 8z"/>`
};

const orchardData = [
  { name: "Algebra", subjects: ["Algebraic structures", "Linear algebra", "Group theory", "Rings and fields"], description: "The study of abstract structures and operations.", level: "Intermediate", type: "Theoretical" },
  { name: "Analysis", subjects: ["Real analysis", "Sequences and series", "Functions", "Integration", "Complex analysis"], description: "The study of continuity, limits and variation.", level: "Intermediate", type: "Theoretical" },
  { name: "Geometry", subjects: ["Euclidean geometry", "Differential geometry", "Algebraic geometry"], description: "The study of shapes, distances and spaces.", level: "Beginner", type: "Theoretical" },
  { name: "Topology", subjects: ["Topological spaces", "Homotopy", "Homology", "Covering spaces"], description: "The study of properties preserved under deformation.", level: "Advanced", type: "Theoretical" },
  { name: "Probability and Statistics", icon: "Probability", subjects: ["Random variables", "Statistical inference", "Distributions", "Stochastic processes"], description: "The study of uncertainty, data and random phenomena.", level: "Intermediate", type: "Applied" },
  { name: "Logic", subjects: ["Propositional logic", "Predicate logic", "Proofs", "Model theory"], description: "The study of formal reasoning and truth.", level: "Beginner", type: "Theoretical" },
  { name: "Number Theory", subjects: ["Divisibility", "Congruences", "Arithmetic functions", "Prime numbers"], description: "The study of integers and their properties.", level: "Intermediate", type: "Theoretical" },
  { name: "Applied Mathematics", subjects: ["Modeling", "Differential equations", "Optimization", "Simulation"], description: "Mathematical methods applied to the real world.", level: "Advanced", type: "Applied" },
  { name: "Numerical Analysis", subjects: ["Approximation", "Numerical integration", "Linear solvers", "Error analysis"], description: "Algorithms for obtaining reliable numerical solutions.", level: "Intermediate", type: "Applied" },
  { name: "Optimization", subjects: ["Convexity", "Operations research", "Optimal control", "Decision methods"], description: "The search for the best solution under constraints.", level: "Intermediate", type: "Applied" },
  { name: "Signal Theory", subjects: ["Fourier analysis", "Filtering", "Sampling", "Time-frequency methods"], description: "The mathematical study of signals and information-bearing waves.", level: "Advanced", type: "Applied" },
  { name: "Mathematical Modeling", subjects: ["Physical systems", "Dynamical systems", "Simulation", "Model validation"], description: "The translation of real phenomena into mathematical structures.", level: "Intermediate", type: "Applied" },
  { name: "Information Theory", subjects: ["Entropy", "Coding", "Compression", "Communication channels"], description: "The measurement, transmission and representation of information.", level: "Advanced", type: "Applied" },
  { name: "Discrete Mathematics", subjects: ["Combinatorics", "Graph theory", "Algorithms", "Discrete structures"], description: "The study of countable structures and finite processes.", level: "Beginner", type: "Theoretical" },
  { name: "Music", subjects: ["Harmony", "Rhythm", "Acoustics", "Generative composition"], description: "Mathematical structures heard through sound and music.", level: "Beginner", type: "Cultural" },
  { name: "Movies", subjects: ["Visual effects", "Animation", "Image geometry", "Narrative patterns"], description: "Mathematics encountered through cinema and moving images.", level: "Beginner", type: "Cultural" },
  { name: "Others", subjects: ["Unexpected applications", "Cross-disciplinary ideas", "Experiments", "Curiosities"], description: "Explorations that do not fit neatly into a single domain.", level: "Beginner", type: "Open" }
];

const bananaDomains = [
  { name: "Linear Algebra", icon: "Algebra", description: "Vectors, matrices and linear transformations." },
  { name: "Analysis", icon: "Analysis", description: "Limits, continuity, functions and variation." },
  { name: "Geometry", icon: "Geometry", description: "Shapes, spaces, distances and transformations." },
  { name: "Algebra", icon: "Algebra", description: "Structures, equations and symbolic operations." },
  { name: "Probability and Statistics", icon: "Probability", description: "Randomness, uncertainty, data and inference." },
  { name: "Numerical Analysis", icon: "Numerical Analysis", description: "Approximation and computational methods." },
  { name: "Optimization", icon: "Optimization", description: "Finding the best solution under constraints." },
  { name: "Signal Theory", icon: "Signal Theory", description: "Signals, frequencies, filtering and sampling." },
  { name: "Mathematical Modeling", icon: "Mathematical Modeling", description: "Mathematical representations of real systems." },
  { name: "Information Theory", icon: "Information Theory", description: "Entropy, coding, compression and communication." },
  { name: "Discrete Mathematics", icon: "Discrete Mathematics", description: "Graphs, combinatorics and discrete structures." },
  { name: "Differential Equations", icon: "Differential Equations", description: "Equations describing change and dynamic systems." }
];

const demonstrationDocuments = [
  { theme: "Linear Algebra", icon: "Algebra", title: "Course — Vector Spaces", type: "Course", level: "L1", pages: 24, date: "2024-05-12" },
  { theme: "Linear Algebra", icon: "Algebra", title: "Worksheet 01 — Fundamental Concepts", type: "Worksheet", level: "L1", pages: 8, date: "2024-05-12" },
  { theme: "Linear Algebra", icon: "Algebra", title: "Solutions — Worksheet 01", type: "Solutions", level: "L1", pages: 9, date: "2024-05-13" },
  { theme: "Analysis", icon: "Analysis", title: "Course — Multivariable Functions", type: "Course", level: "L2", pages: 32, date: "2024-05-10" },
  { theme: "Analysis", icon: "Analysis", title: "Worksheet 01 — Limits and Continuity", type: "Worksheet", level: "L2", pages: 10, date: "2024-05-10" },
  { theme: "Analysis", icon: "Analysis", title: "Solutions — Worksheet 01", type: "Solutions", level: "L2", pages: 11, date: "2024-05-11" },
  { theme: "Probability and Statistics", icon: "Probability", title: "Course — Random Variables and Common Distributions", type: "Course", level: "L2", pages: 28, date: "2024-05-08" },
  { theme: "Probability and Statistics", icon: "Probability", title: "Worksheet 01 — Discrete Distributions", type: "Worksheet", level: "L2", pages: 9, date: "2024-05-08" },
  { theme: "Probability and Statistics", icon: "Probability", title: "Solutions — Worksheet 01", type: "Solutions", level: "L2", pages: 10, date: "2024-05-09" },
  { theme: "Optimization", icon: "Optimization", title: "Course — Unconstrained Optimization", type: "Course", level: "L3", pages: 31, date: "2024-05-06" },
  { theme: "Optimization", icon: "Optimization", title: "Worksheet 01 — Critical Points and Convexity", type: "Worksheet", level: "L3", pages: 9, date: "2024-05-06" },
  { theme: "Optimization", icon: "Optimization", title: "Solutions — Worksheet 01", type: "Solutions", level: "L3", pages: 10, date: "2024-05-07" },
  { theme: "Differential Equations", icon: "Differential Equations", title: "Course — Ordinary Differential Equations", type: "Course", level: "L2", pages: 27, date: "2024-05-04" },
  { theme: "Differential Equations", icon: "Differential Equations", title: "Worksheet 01 — First-Order Equations", type: "Worksheet", level: "L2", pages: 8, date: "2024-05-04" },
  { theme: "Differential Equations", icon: "Differential Equations", title: "Solutions — Worksheet 01", type: "Solutions", level: "L2", pages: 9, date: "2024-05-05" }
];

const publishedDocuments = Array.isArray(window.BANANA_DOCUMENTS) ? window.BANANA_DOCUMENTS : [];
const publishedKeys = new Set(publishedDocuments.map(doc => `${doc.theme}::${doc.title}`));
const documents = [
  ...publishedDocuments,
  ...demonstrationDocuments.filter(doc => !publishedKeys.has(`${doc.theme}::${doc.title}`))
];

const validRoutes = ["home", "bananas", "orchard", "legal", "privacy"];
const pageTitles = {
  home: "The Banana Theorem",
  bananas: "Bananas — The Banana Theorem",
  orchard: "Orchard — The Banana Theorem",
  legal: "Legal Notice — The Banana Theorem",
  privacy: "Privacy — The Banana Theorem"
};
const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const formatDate = date => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${date}T12:00:00`));
const safeFileHref = value => encodeURI(value).replace(/"/g, "%22");

function topicIcon(name) {
  const path = iconPaths[name] || iconPaths.Geometry;
  return `<span class="topic-icon" aria-hidden="true"><svg viewBox="0 0 50 50" fill="none" stroke="currentColor" stroke-width=".8">${path}</svg></span>`;
}

function route() {
  const requested = location.hash.slice(1).split("?")[0];
  const pageName = validRoutes.includes(requested) ? requested : "home";
  document.querySelectorAll("[data-page]").forEach(page => {
    page.hidden = page.dataset.page !== pageName;
  });
  document.querySelectorAll("[data-route-link]").forEach(link => {
    const active = link.dataset.routeLink === pageName;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document.title = pageTitles[pageName];
  closeMenu();
  if (requested === "essay") {
    requestAnimationFrame(() => document.querySelector("#essay").scrollIntoView({ behavior: "smooth" }));
  } else {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
}

function populateSelect(formId, name, values) {
  const select = document.querySelector(`#${formId} select[name="${name}"]`);
  values.forEach(value => select.add(new Option(value, value)));
}

function renderDocuments() {
  const form = document.querySelector("#banana-filters");
  const query = normalize(form.elements.query.value || "");
  const theme = form.elements.theme.value;
  const level = form.elements.level.value;
  const type = form.elements.type.value;
  const sort = form.elements.sort.value;

  const filteredDomains = bananaDomains.map(domain => {
    const domainMatchesQuery = !query || normalize(`${domain.name} ${domain.description}`).includes(query);
    const matchingDocuments = documents.filter(doc => {
      if (doc.theme !== domain.name) return false;
      const documentMatchesQuery = domainMatchesQuery || normalize(`${doc.title} ${doc.type} ${doc.level}`).includes(query);
      return documentMatchesQuery &&
        (!level || doc.level === level) &&
        (!type || doc.type === type);
    }).sort((a, b) => {
      if (sort === "alpha") return a.title.localeCompare(b.title, "en");
      if (sort === "oldest") return a.date.localeCompare(b.date);
      return b.date.localeCompare(a.date);
    });

    const canShowEmptyDomain = domainMatchesQuery && !level && !type;
    return { ...domain, documents: matchingDocuments, visible: (!theme || domain.name === theme) && (canShowEmptyDomain || matchingDocuments.length > 0) };
  }).filter(domain => domain.visible);

  filteredDomains.sort((a, b) => {
    if (sort === "alpha") return a.name.localeCompare(b.name, "en");
    const aDate = a.documents[0]?.date;
    const bDate = b.documents[0]?.date;
    if (!aDate && !bDate) return bananaDomains.findIndex(item => item.name === a.name) - bananaDomains.findIndex(item => item.name === b.name);
    if (!aDate) return 1;
    if (!bDate) return -1;
    return sort === "oldest" ? aDate.localeCompare(bDate) : bDate.localeCompare(aDate);
  });

  document.querySelector("#banana-list").innerHTML = filteredDomains.map(domain => `
    <section class="document-group${domain.documents.length ? "" : " awaiting-resources"}" aria-labelledby="group-${normalize(domain.name).replace(/\s/g, "-")}">
      <div class="group-heading">
        ${topicIcon(domain.icon)}
        <div>
          <h2 id="group-${normalize(domain.name).replace(/\s/g, "-")}">${domain.name}</h2>
          <p>${domain.description}</p>
        </div>
      </div>
      <div class="group-documents">
        ${domain.documents.length ? domain.documents.map(doc => `
          <article class="document-row">
            <div class="document-title"><span class="pdf-icon">PDF</span><span>${doc.title}</span></div>
            <span class="doc-cell">PDF</span>
            <span class="doc-cell">${doc.level}</span>
            <span class="doc-cell doc-pages">${doc.pages ? `${doc.pages} p.` : "—"}</span>
            <time class="doc-cell" datetime="${doc.date}">${formatDate(doc.date)}</time>
            ${doc.file ? `
            <a class="download-button" href="${safeFileHref(doc.file)}" download aria-label="Download ${doc.title}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v3h14v-3"/></svg>
            </a>` : `
            <button class="download-button" type="button" data-download="${encodeURIComponent(doc.title)}" aria-label="Download ${doc.title}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v3h14v-3"/></svg>
            </button>`}
          </article>
        `).join("") : `
          <div class="coming-soon">
            <span>Resources coming soon</span>
            <i aria-hidden="true">→</i>
          </div>
        `}
      </div>
    </section>
  `).join("");

  const documentCount = filteredDomains.reduce((total, domain) => total + domain.documents.length, 0);
  document.querySelector("#banana-empty").hidden = filteredDomains.length > 0;
  document.querySelector("#banana-results-meta").textContent = `${filteredDomains.length} domain${filteredDomains.length === 1 ? "" : "s"} · ${documentCount} document${documentCount === 1 ? "" : "s"}`;
}

function renderOrchard() {
  const form = document.querySelector("#orchard-filters");
  const query = normalize(form.elements.query.value || "");
  const level = form.elements.level.value;
  const theme = form.elements.theme.value;
  const type = form.elements.type.value;
  const sort = form.elements.sort.value;

  const filtered = orchardData.filter(item => {
    const haystack = normalize(`${item.name} ${item.subjects.join(" ")} ${item.description}`);
    return (!query || haystack.includes(query)) &&
      (!level || item.level === level) &&
      (!theme || item.name === theme) &&
      (!type || item.type === type);
  }).sort((a, b) => sort === "subjects"
    ? b.subjects.length - a.subjects.length || a.name.localeCompare(b.name, "en")
    : a.name.localeCompare(b.name, "en"));

  document.querySelector("#orchard-list").innerHTML = filtered.map(item => `
    <article class="orchard-row" tabindex="0">
      ${topicIcon(item.icon || item.name)}
      <div class="orchard-name">${item.name}</div>
      <div class="subject-list">${item.subjects.map(subject => `<span>${subject}</span>`).join("")}</div>
      <div class="orchard-description">${item.description}</div>
      <span class="orchard-arrow" aria-hidden="true">→</span>
    </article>
  `).join("");

  document.querySelector("#orchard-empty").hidden = filtered.length > 0;
  document.querySelector("#orchard-results-meta").textContent = `${filtered.length} domain${filtered.length === 1 ? "" : "s"}`;
}

function downloadDocument(encodedTitle) {
  const title = decodeURIComponent(encodedTitle);
  const pdfText = normalize(title).replace(/[^\x20-\x7E]/g, "").replace(/[()\\]/g, char => `\\${char}`);
  const stream = [
    "BT", "/F1 22 Tf", "72 750 Td", "(THE BANANA THEOREM) Tj",
    "0 -52 Td", "/F1 16 Tf", `(${pdfText}) Tj`,
    "0 -40 Td", "/F1 11 Tf", "(Demonstration document generated from the catalogue.) Tj",
    "0 -24 Td", "(A mathematical exploration always begins with a good question.) Tj", "ET"
  ].join("\n");
  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>\nendobj\n",
    `4 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}\nendstream\nendobj\n`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman >>\nendobj\n"
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach(object => { offsets.push(pdf.length); pdf += object; });
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach(offset => { pdf += `${String(offset).padStart(10, "0")} 00000 n \n`; });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const blob = new Blob([pdf], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${normalize(title).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 500);
  showToast(`“${title}” is ready to download.`);
}

let toastTimer;
function showToast(message) {
  const toast = document.querySelector(".toast");
  toast.textContent = message;
  toast.setAttribute("aria-hidden", "false");
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
    toast.setAttribute("aria-hidden", "true");
  }, 3500);
}

const menuButton = document.querySelector(".menu-button");
const mobilePanel = document.querySelector(".mobile-panel");

function closeMenu() {
  menuButton.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
  mobilePanel.classList.remove("open");
  mobilePanel.setAttribute("aria-hidden", "true");
  document.body.classList.remove("menu-open");
}

menuButton.addEventListener("click", () => {
  const opening = !mobilePanel.classList.contains("open");
  mobilePanel.classList.toggle("open", opening);
  menuButton.classList.toggle("open", opening);
  menuButton.setAttribute("aria-expanded", String(opening));
  menuButton.setAttribute("aria-label", opening ? "Close menu" : "Open menu");
  mobilePanel.setAttribute("aria-hidden", String(!opening));
  document.body.classList.toggle("menu-open", opening);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});
document.querySelector("#banana-filters").addEventListener("input", renderDocuments);
document.querySelector("#banana-filters").addEventListener("change", renderDocuments);
document.querySelector("#orchard-filters").addEventListener("input", renderOrchard);
document.querySelector("#orchard-filters").addEventListener("change", renderOrchard);
document.addEventListener("click", event => {
  const download = event.target.closest("[data-download]");
  if (download) downloadDocument(download.dataset.download);
  const reset = event.target.closest("[data-reset]");
  if (reset) {
    const form = document.querySelector(reset.dataset.reset === "bananas" ? "#banana-filters" : "#orchard-filters");
    form.reset();
    reset.dataset.reset === "bananas" ? renderDocuments() : renderOrchard();
  }
});

populateSelect("banana-filters", "theme", bananaDomains.map(domain => domain.name));
populateSelect("orchard-filters", "theme", orchardData.map(item => item.name));
document.querySelector("#year").textContent = new Date().getFullYear();
window.addEventListener("hashchange", route);
route();
renderDocuments();
renderOrchard();
