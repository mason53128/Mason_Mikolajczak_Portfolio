// Run with: npm test
/* global process */
import assert from "node:assert";
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

test("add-project saves the answers and copies the media", () => {
    const root = mkdtempSync(join(tmpdir(), "add-project-"));
    mkdirSync(join(root, "scripts"));
    mkdirSync(join(root, "src/data"), { recursive: true });
    copyFileSync(fileURLToPath(new URL("./add-project.js", import.meta.url)), join(root, "scripts/add-project.js"));
    writeFileSync(join(root, "package.json"), '{"type":"module"}');
    writeFileSync(join(root, "src/data/projects.json"), "[]");
    writeFileSync(join(root, "shot.PNG"), "x");

    const answers = [
        "My App!", "Line one", "", "Line two", "", "", "bad", "2026-01", "Present", "Python, , R",
        `"${join(root, "shot.PNG")}"`, "javascript:alert(1)", "https://github.com/a/b", "", "",
    ];
    execFileSync(process.execPath, [join(root, "scripts/add-project.js")], { input: answers.join("\n") + "\n" });

    assert.deepStrictEqual(JSON.parse(readFileSync(join(root, "src/data/projects.json"), "utf8")), [{
        title: "My App!",
        description: "Line one\n\nLine two",
        date: "2026-01",
        end: "present",
        tags: ["Python", "R"],
        media: "/projects/my-app.png",
        links: [{ label: "GitHub", url: "https://github.com/a/b" }],
    }]);
    assert.strictEqual(readFileSync(join(root, "public/projects/my-app.png"), "utf8"), "x");
    rmSync(root, { recursive: true });
});
