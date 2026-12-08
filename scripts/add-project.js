// Run with: npm run add-project
/* global process */
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { extname } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

const dataFile = fileURLToPath(new URL("../src/data/projects.json", import.meta.url));
const mediaDir = fileURLToPath(new URL("../public/projects/", import.meta.url));
const mediaTypes = [".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".mp4", ".webm"];

const rl = createInterface({ input: process.stdin });
const lines = rl[Symbol.asyncIterator]();

const ask = async (question) => {
    process.stdout.write(question);
    const { value, done } = await lines.next();
    if (done) {
        console.error("\nCancelled. Nothing was saved.");
        process.exit(1);
    }
    return value.trim();
};

// Repeats the question until `check` returns no error message.
const askValid = async (question, check) => {
    for (;;) {
        const answer = await ask(question);
        const error = check(answer);
        if (!error) return answer;
        console.log(`  ${error}`);
    }
};

const isMonth = (value) => /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
const unquote = (value) => value.replace(/^&\s*/, "").replace(/^["']|["']$/g, "");
const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const projects = JSON.parse(readFileSync(dataFile, "utf8"));

const title = await askValid("Project name: ", (value) => {
    if (!slugify(value)) return "A name with letters or numbers is required.";
    if (projects.some((project) => slugify(project.title) === slugify(value))) return "That project already exists.";
});

console.log("Description (paste or type, then press Enter on two empty lines when done):");
const description = [];
// Two empty lines, so pasted text with blank lines between paragraphs stays in the description.
do description.push(await ask("> "));
while (!description.join("") || description.slice(-2).join(""));

const now = new Date();
const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
const date =
    (await askValid(`Start date YYYY-MM (Enter for ${thisMonth}): `, (value) => {
        if (value && !isMonth(value)) return "Use the format YYYY-MM, like 2026-07.";
    })) || thisMonth;

const end = (
    await askValid("End date YYYY-MM, 'present', or Enter to skip: ", (value) => {
        if (value && !isMonth(value) && value.toLowerCase() !== "present") return "Use YYYY-MM or 'present'.";
    })
).toLowerCase();

const tags = (await ask("Tags, separated by commas (e.g. Data Science, Python): "))
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

const source = unquote(
    await askValid("Photo/video file (drag it here, or Enter to skip): ", (value) => {
        const file = unquote(value);
        if (!file) return;
        if (!existsSync(file)) return "File not found.";
        if (!mediaTypes.includes(extname(file).toLowerCase())) return `Use one of: ${mediaTypes.join(" ")}`;
    }),
);

const links = [];
for (;;) {
    const question = links.length ? "Another link (Enter to finish): " : "GitHub or other link (Enter to skip): ";
    const url = await askValid(question, (value) => {
        if (value && !/^https?:\/\/\S+$/.test(value)) return "Links must start with http:// or https://";
    });
    if (!url) break;
    const fallback = url.includes("github.com") ? "GitHub" : "Link";
    links.push({ label: (await ask(`Button text (Enter for "${fallback}"): `)) || fallback, url });
}

rl.close();

let media = "";
if (source) {
    const name = slugify(title) + extname(source).toLowerCase();
    mkdirSync(mediaDir, { recursive: true });
    copyFileSync(source, mediaDir + name);
    media = `/projects/${name}`;
}

projects.push({ title, description: description.join("\n").trim(), date, end, tags: [...new Set(tags)], media, links });
writeFileSync(dataFile, JSON.stringify(projects, null, 2) + "\n");
console.log(`\nAdded "${title}". Commit and push to publish it.`);
