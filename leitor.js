/* leitor.js — Aba "Textos" + leitor das obras do marxists.org
   Carregar DEPOIS do script principal, na ordem:
   books.js → script principal → textos/index.js → leitor.js */
(function () {
  "use strict";

  const OBRAS = Array.isArray(window.TEXTOS) ? window.TEXTOS.filter(w => w && w.id && Array.isArray(w.chapters)) : [];
  if (!OBRAS.length) return;

  /* ===== integração com o roteamento do site ===== */
  try { validSections.push("textos"); } catch (e) {}
  try { SECTION_LABELS.textos = "Textos"; } catch (e) {}
  const BASE = (typeof BASE_TITLE === "string") ? BASE_TITLE : "Biblioteca — Arquivo de Leituras";

  /* ===== CSS ===== */
  const css = `
.reader-top{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:18px}
.reader-work-head{border-bottom:1px solid var(--line-strong);padding-bottom:14px;margin-bottom:24px}
.reader-work-head h2{font-family:var(--font-display);font-weight:500;font-size:clamp(24px,4vw,32px);margin:0 0 4px;line-height:1.15}
.reader-work-head p{margin:0;color:var(--muted);font-style:italic;font-size:15px}
.reader-body{max-width:72ch;margin:0 auto;font-size:var(--reader-fs,19px);line-height:1.85;color:var(--ink)}
.reader-body h1,.reader-body h2{font-family:var(--font-display);font-weight:500;line-height:1.25;margin:1.4em 0 .6em}
.reader-body h3,.reader-body h4{font-family:var(--font-display);font-weight:500;margin:1.3em 0 .5em}
.reader-body p{margin:0 0 1em}
.reader-body blockquote{margin:1.2em 0;padding:10px 16px;border-left:2px solid var(--accent);background:var(--accent-soft);font-style:italic}
.reader-body hr{border:0;border-top:1px solid var(--line-strong);margin:2.2em auto;width:55%}
.reader-body a{color:var(--accent)}
.reader-body img{max-width:100%;height:auto;display:block;margin:1.2em auto;border:1px solid var(--line);border-radius:3px}
.reader-body sup a{text-decoration:none;font-size:.72em}
.reader-body table{width:100%;border-collapse:collapse;margin:1em 0;font-size:.9em}
.reader-body td,.reader-body th{border:1px solid var(--line);padding:6px 8px;vertical-align:top}
.reader-missing{max-width:640px;margin:24px auto;border:1px dashed var(--line-strong);border-left:3px solid var(--amber);border-radius:3px;background:var(--surface);padding:18px 20px}
.reader-missing code{font:500 12.5px var(--font-ui);background:var(--bg);border:1px solid var(--line);border-radius:2px;padding:2px 6px}
.reader-missing ol{margin:10px 0 0;padding-left:20px;color:var(--muted);font-size:14px;line-height:1.7}
.textos-continuar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:var(--accent-soft);border-left:3px solid var(--accent);border-radius:3px;padding:12px 16px;margin:0 0 18px}
.textos-hint{max-width:720px}
#reader-select{max-width:340px}
@media(max-width:600px){#reader-select{max-width:200px}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* ===== helpers ===== */
  const $id = id => document.getElementById(id);
  function loadJSON(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function saveJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function chapterUrl(w, ch) { return w.source.replace(/\/?$/, "/") + ch.file; }
  function initials(s) { const p = (s || "?").trim().split(/\s+/); return ((p[0] || "?")[0] + (p[1] ? p[1][0] : "")).toUpperCase(); }
  let font = loadJSON("biblioteca-texto-font", null) || 19;
  let progress = loadJSON("biblioteca-texto-progress", {});
  let availCache = {};
  let curWork = null, curN = 0, readerOpen = false, curKey = "", saveTimer = null;
  const htmlCache = new Map();

  /* ===== seções ===== */
  const main = document.querySelector("main");
  const secLib = document.createElement("section");
  secLib.className = "page-section"; secLib.id = "textos";
  secLib.innerHTML = `
    <div class="section-head"><h2>Textos</h2><span class="count" id="textos-count"></span></div>
    <p class="section-intro">Obras completas para ler direto no site, a partir do <a href="https://www.marxists.org/portugues/" target="_blank" rel="noopener">Marxists Internet Archive</a>. Capítulos ainda