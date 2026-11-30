
import { readFile, writeFile } from "node:fs/promises";

const ROOT = new URL("../", import.meta.url);
const BASE = "https://www.fis-ski.com/DB/general/fis-points-details.html";
const LIST_ID = process.env.FIS_LIST_ID || "";
const sleep = ms => new Promise(r => setTimeout(r, ms));

// 1. Les FIS-kodene rett fra script.js, så du bare har én liste å vedlikeholde
const source = await readFile(new URL("script.js", ROOT), "utf8");
const codes = [...source.matchAll(/fisCode:\s*"(\d+)"/g)].map(m => m[1]);

// 2. Les eksisterende historikk
let store = { updated: null, athletes: {} };
try {
    store = JSON.parse(await readFile(new URL("history.json", ROOT), "utf8"));
} catch { /* første kjøring */ }

function toText(html) {
    return html
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<[^>]+>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/\s+/g, " ");
}

const num = s => {
    const v = Number(s);
    return s === "---" || !Number.isFinite(v) || v >= 999.99 ? null : v;
};

async function fetchAthlete(code) {
    const params = new URLSearchParams({ sectorcode: "AL", fiscode: code });
    if (LIST_ID) params.set("listid", LIST_ID);

    const res = await fetch(`${BASE}?${params}`, {
        headers: { "User-Agent": "Mozilla/5.0 (NTG Alpine Statistics skoleprosjekt)" }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const html = await res.text();
    if (process.env.DEBUG) await writeFile(`debug-${code}.html`, html);
    const text = toText(html);

    // Overskrift: "21st FIS points list 2026/27 (17-11-2026)"
    const head = text.match(/FIS points list (\d{4}\/\d{2}) \((\d{2})-(\d{2})-(\d{4})\)/);
    if (!head) throw new Error("Fant ikke listenavn/dato på siden");
    const [, season, dd, mm, yyyy] = head;

    // Raden til utøveren: fra FIS-koden til første SL og GS etter den
    const row = text.match(
        new RegExp(`${code}[\\s\\S]*?\\bSL\\s+(---|\\d+\\.\\d+)[\\s\\S]*?\\bGS\\s+(---|\\d+\\.\\d+)`)
    );
    if (!row) throw new Error("Fant ikke utøveren i listen");

    return { date: `${yyyy}-${mm}-${dd}`, season, SL: num(row[1]), GS: num(row[2]) };
}

let added = 0, failed = 0;

for (const code of codes) {
    try {
        const entry = await fetchAthlete(code);
        const list = (store.athletes[code] ||= []);

        if (list.some(e => e.date === entry.date)) {
            console.log(`${code}: ${entry.date} er allerede lagret`);
        } else {
            list.push(entry);
            list.sort((a, b) => a.date.localeCompare(b.date));
            added++;
            console.log(`${code}: ${entry.date}  SL ${entry.SL}  GS ${entry.GS}`);
        }
    } catch (err) {
        failed++;
        console.warn(`${code}: FEILET – ${err.message}`);
    }
    await sleep(2000); // vær snill mot serveren
}

store.updated = new Date().toISOString();
await writeFile(new URL("history.json", ROOT), JSON.stringify(store, null, 2) + "\n");

console.log(`\nFerdig. ${added} nye målinger, ${failed} feil, ${codes.length} utøvere sjekket.`);
if (failed === codes.length && codes.length > 0) process.exit(1); // alt feilet → synlig feil i Actions