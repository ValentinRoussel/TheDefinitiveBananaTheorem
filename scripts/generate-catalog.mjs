import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const documentsRoot = path.join(siteRoot, "documents");
const dataRoot = path.join(siteRoot, "data");

const domains = {
  "linear-algebra": { theme: "Linear Algebra", icon: "Algebra" },
  analysis: { theme: "Analysis", icon: "Analysis" },
  geometry: { theme: "Geometry", icon: "Geometry" },
  algebra: { theme: "Algebra", icon: "Algebra" },
  "probability-and-statistics": { theme: "Probability and Statistics", icon: "Probability" },
  probability: { theme: "Probability and Statistics", icon: "Probability" },
  statistics: { theme: "Probability and Statistics", icon: "Probability" },
  "numerical-analysis": { theme: "Numerical Analysis", icon: "Numerical Analysis" },
  optimization: { theme: "Optimization", icon: "Optimization" },
  "signal-theory": { theme: "Signal Theory", icon: "Signal Theory" },
  "mathematical-modeling": { theme: "Mathematical Modeling", icon: "Mathematical Modeling" },
  "information-theory": { theme: "Information Theory", icon: "Information Theory" },
  "discrete-mathematics": { theme: "Discrete Mathematics", icon: "Discrete Mathematics" },
  "differential-equations": { theme: "Differential Equations", icon: "Differential Equations" }
};

const types = {
  course: "Course",
  worksheet: "Worksheet",
  solutions: "Solutions",
  solution: "Solutions"
};

const titleCase = value => value
  .split(/[-_\s]+/)
  .filter(Boolean)
  .map((word, index) => {
    if (/^\d+$/.test(word)) return word;
    if (index > 0 && ["and", "of", "the"].includes(word.toLowerCase())) return word.toLowerCase();
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  })
  .join(" ");

function makeTitle(filename, type) {
  let stem = path.basename(filename, path.extname(filename)).replace(/[<>"]/g, "");
  const typePrefix = type.toLowerCase();
  if (stem.toLowerCase().startsWith(`${typePrefix}-`)) {
    stem = stem.slice(typePrefix.length + 1);
  }
  const words = titleCase(stem);
  const numbered = words.match(/^(\d+)\s+(.+)$/);
  return numbered ? `${type} ${numbered[1]} — ${numbered[2]}` : `${type} — ${words}`;
}

function countPdfPages(buffer) {
  const text = buffer.toString("latin1");
  const matches = text.match(/\/Type\s*\/Page\b/g);
  if (matches?.length) return matches.length;
  const counts = [...text.matchAll(/\/Count\s+(\d+)/g)].map(match => Number(match[1]));
  return counts.length ? Math.max(...counts) : 0;
}

async function walk(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(fullPath));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".pdf")) files.push(fullPath);
  }
  return files;
}

function parseLocation(fullPath) {
  const relative = path.relative(documentsRoot, fullPath);
  const parts = relative.split(path.sep);
  if (parts.length >= 4) {
    return {
      domainSlug: parts[0].toLowerCase(),
      level: parts[1].toUpperCase(),
      typeSlug: parts[2].toLowerCase(),
      filename: parts.at(-1)
    };
  }
  const flat = parts.at(-1).split("__");
  if (flat.length === 4) {
    return {
      domainSlug: flat[0].toLowerCase(),
      level: flat[1].toUpperCase(),
      typeSlug: flat[2].toLowerCase(),
      filename: flat[3]
    };
  }
  throw new Error(`Invalid PDF location: ${relative}`);
}

await fs.mkdir(documentsRoot, { recursive: true });
await fs.mkdir(dataRoot, { recursive: true });

let previous = [];
try {
  previous = JSON.parse(await fs.readFile(path.join(dataRoot, "documents.json"), "utf8"));
} catch {
  previous = [];
}
const previousByFile = new Map(previous.map(doc => [doc.file, doc]));
const files = await walk(documentsRoot);
const generated = [];

for (const fullPath of files) {
  const parsed = parseLocation(fullPath);
  const domain = domains[parsed.domainSlug];
  const type = types[parsed.typeSlug];
  if (!domain) throw new Error(`Unknown domain "${parsed.domainSlug}" for ${fullPath}`);
  if (!type) throw new Error(`Unknown document type "${parsed.typeSlug}" for ${fullPath}`);
  if (!/^L[1-9]$/.test(parsed.level)) throw new Error(`Invalid level "${parsed.level}" for ${fullPath}`);

  const relativeFile = path.relative(siteRoot, fullPath).split(path.sep).join("/");
  const buffer = await fs.readFile(fullPath);
  const previousDocument = previousByFile.get(relativeFile);

  generated.push({
    theme: domain.theme,
    icon: domain.icon,
    title: makeTitle(parsed.filename, type),
    type,
    level: parsed.level,
    pages: countPdfPages(buffer),
    date: previousDocument?.date || new Date().toISOString().slice(0, 10),
    file: relativeFile
  });
}

generated.sort((a, b) =>
  a.theme.localeCompare(b.theme, "en") ||
  b.date.localeCompare(a.date) ||
  a.title.localeCompare(b.title, "en")
);

await fs.writeFile(path.join(dataRoot, "documents.json"), `${JSON.stringify(generated, null, 2)}\n`, "utf8");
await fs.writeFile(
  path.join(dataRoot, "documents.js"),
  `// This file is generated by scripts/generate-catalog.mjs.\n// Do not edit it manually.\nwindow.BANANA_DOCUMENTS = ${JSON.stringify(generated, null, 2)};\n`,
  "utf8"
);

console.log(`Catalog generated: ${generated.length} PDF${generated.length === 1 ? "" : "s"}.`);
