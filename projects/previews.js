/* Covers and moving previews for the client portal. Everything is made in this browser from the video file the user picks;
   only the small results (one picture and a 6-second silent clip per film) are uploaded. */
(function () {
"use strict";
const CSS = `
.pv{position:fixed;inset:0;z-index:95;background:rgba(0,0,0,.66);display:grid;place-items:center;padding:18px}
.pv-c{background:var(--surface);border:1px solid var(--line2);border-radius:18px;width:min(860px,100%);max-height:calc(100svh - 36px);display:flex;flex-direction:column;overflow:hidden;color:var(--text)}
.pv-h{display:flex;justify-content:space-between;gap:14px;align-items:flex-start;padding:20px 22px 14px}.pv-h b{font-size:17px}.pv-b{overflow-y:auto;padding:0 22px 22px;display:flex;flex-direction:column;gap:16px}
.pv-drop{border:1.5px dashed var(--accent-line);background:var(--accent-soft);border-radius:14px;padding:26px 18px;text-align:center;cursor:pointer;font-size:14px;line-height:1.8;display:block}.pv-drop.over{border-style:solid}.pv-drop input{position:absolute;opacity:0;width:1px;height:1px}.pv-drop:focus-within{outline:2px solid var(--accent)}
.pv-l{display:flex;flex-direction:column}.pv-r{display:grid;grid-template-columns:64px minmax(0,1fr) auto;gap:14px;align-items:center;padding:11px 0;border-top:1px solid var(--line)}
.pv-t{width:64px;height:64px;border-radius:9px;background:var(--surface2) center/cover;position:relative;overflow:hidden}.pv-n{font-weight:600;font-size:13.5px;overflow-wrap:anywhere}.pv-s{font-size:12.5px;color:var(--muted)}.pv-s.ok{color:var(--green)}.pv-s.bad{color:var(--red)}
.pv-p{height:5px;border-radius:9px;background:var(--line2);overflow:hidden;margin-top:7px}.pv-p i{display:block;height:100%;background:var(--grad);width:0;transition:width .3s}
.pv-f{grid-column:1/-1;display:flex;gap:7px;overflow-x:auto;padding:2px 2px 8px}.pv-f button{flex:none;height:92px;border:2px solid transparent;border-radius:9px;padding:0;overflow:hidden;background:none;cursor:pointer}.pv-f button.on{border-color:var(--accent)}.pv-f img{height:100%;display:block}
.pv select{max-width:100%;background:var(--surface2);color:var(--text);border:1px solid var(--line2);border-radius:8px;padding:7px 9px;font:inherit;font-size:13px}
@media(max-width:560px){.pv-r{grid-template-columns:52px minmax(0,1fr)}.pv-t{width:52px;height:52px}.pv-r>.pv-a{grid-column:2}}`;
const SEC = 6, sleep = ms => new Promise(r => setTimeout(r, ms));
const b64 = blob => new Promise((res, rej) => { const f = new FileReader(); f.onload = () => res(String(f.result).split(",")[1]); f.onerror = rej; f.readAsDataURL(blob); });
const when = (el, ev, ms = 15000) => new Promise((res, rej) => { const t = setTimeout(() => rej(new Error("TIMEOUT")), ms); el.addEventListener(ev, () => { clearTimeout(t); res(); }, { once: true }); el.addEventListener("error", () => { clearTimeout(t); rej(new Error("FORMAT")); }, { once: true }); });
async function openVideo(file) { const v = document.createElement("video"); v.muted = true; v.playsInline = true; v.preload = "auto"; v.src = URL.createObjectURL(file); await when(v, "loadeddata"); if (!v.videoWidth) throw new Error("FORMAT"); return v; }
const seek = async (v, t) => { t = Math.max(0, Math.min((v.duration || 1) - .06, t)); if (Math.abs(v.currentTime - t) < .01) return; const p = when(v, "seeked", 8000); v.currentTime = t; await p; };
// looks at ~26 moments: light, contrast, colour and movement decide the cover and where the preview starts
async function study(v, step) {
  const N = Math.min(26, Math.max(8, Math.floor(v.duration * 2))), W = 48, H = Math.max(12, Math.round(48 * v.videoHeight / v.videoWidth)), c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d", { willReadFrequently: true }), out = []; let prev = null;
  for (let k = 0; k < N; k++) {
    const t = v.duration * (.03 + .92 * k / (N - 1)); await seek(v, t); x.drawImage(v, 0, 0, W, H); const d = x.getImageData(0, 0, W, H).data, g = new Float32Array(W * H); let s = 0, s2 = 0, sat = 0, mv = 0, ed = 0;
    for (let i = 0, q = 0; i < d.length; i += 4, q++) { const y = d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11; g[q] = y; s += y; s2 += y * y; sat += Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]); if (prev) mv += Math.abs(y - prev[q]); if (q % W) ed += Math.abs(y - g[q - 1]); }
    const n = W * H, m = s / n, sd = Math.sqrt(Math.max(0, s2 / n - m * m)); prev = g;
    const light = m < 26 ? -90 : m < 48 ? -25 : m > 226 ? -70 : m > 200 ? -15 : 0; out.push({ t, m, score: sd * .9 + sat / n * .45 + ed / n * 2.2 + light, mv: mv / n }); step((k + 1) / N);
  }
  return out;
}
const best = fr => fr.reduce((a, b) => b.score > a.score ? b : a);
function begin(fr, dur, cover) { if (dur <= SEC + .5) return 0; let top = null; fr.forEach(a => { if (a.t > dur - SEC - .2) return; const w = fr.filter(b => b.t >= a.t && b.t <= a.t + SEC), dark = w.filter(b => b.m < 26).length, sc = w.reduce((s, b) => s + b.score + Math.min(30, b.mv) * .6, 0) / w.length - dark * 40 + (cover != null && a.t <= cover && cover <= a.t + SEC ? 14 : 0); if (!top || sc > top.sc) top = { t: a.t, sc }; }); return top ? top.t : 0; }
async function still(v, t, max, q) { await seek(v, t); const k = Math.min(1, max / Math.max(v.videoWidth, v.videoHeight)), c = document.createElement("canvas"); c.width = Math.round(v.videoWidth * k); c.height = Math.round(v.videoHeight * k); c.getContext("2d").drawImage(v, 0, 0, c.width, c.height); return new Promise(r => c.toBlob(r, "image/jpeg", q)); }
const TYPES = ["video/mp4;codecs=avc1.4D401F", "video/mp4;codecs=avc1.42E01F", "video/mp4", "video/webm;codecs=vp9", "video/webm"];
async function record(v, t, step) {
  const type = window.MediaRecorder && TYPES.find(x => MediaRecorder.isTypeSupported(x)); if (!type) return null;
  const k = Math.min(1, 720 / Math.min(v.videoWidth, v.videoHeight)), even = n => Math.max(2, Math.round(n / 2) * 2), c = document.createElement("canvas"); c.width = even(v.videoWidth * k); c.height = even(v.videoHeight * k); const x = c.getContext("2d");
  await seek(v, t); x.drawImage(v, 0, 0, c.width, c.height); const len = Math.min(SEC, v.duration - t - .05), st = c.captureStream(30), rec = new MediaRecorder(st, { mimeType: type, videoBitsPerSecond: 1.9e6 }), parts = []; rec.ondataavailable = e => e.data.size && parts.push(e.data);
  const done = new Promise(r => rec.onstop = r); rec.start(); await v.play(); const end = t + len;
  await new Promise(res => { let live = true; const stop = () => { if (live) { live = false; res(); } }, draw = () => { if (!live) return; x.drawImage(v, 0, 0, c.width, c.height); step(Math.min(1, (v.currentTime - t) / len)); if (v.currentTime >= end || v.ended) return stop(); v.requestVideoFrameCallback ? v.requestVideoFrameCallback(draw) : requestAnimationFrame(draw); }; draw(); setTimeout(stop, (len + 6) * 1000); });
  v.pause(); rec.stop(); await done; st.getTracks().forEach(z => z.stop()); return new Blob(parts, { type: type.split(";")[0] });
}

async function open(o) {
  const { L, esc, call, client, items, thumb } = o; if (!document.getElementById("pvCss")) { const s = document.createElement("style"); s.id = "pvCss"; s.textContent = CSS; document.head.appendChild(s); }
  const d = document.createElement("div"); d.className = "pv"; d.dataset.notr = "1"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); let busy = false;
  d.innerHTML = `<div class="pv-c"><div class="pv-h"><div><b>${L("أغلفة ومعاينات", "Covers and previews")} · <bdi>${esc(client.name)}</bdi></b><div class="t-sub">${L("اختر ملفات الفيديو من جهازك دفعة واحدة. نختار لكل فيلم أفضل لقطة غلاف ونصنع معاينة متحركة مدتها 6 ثوانٍ. الفيديو نفسه لا يُرفع.", "Pick the video files from this device, all at once. Each film gets its best frame as a cover and a 6-second moving preview. The video itself is not uploaded.")}</div></div><button type="button" class="mini" data-pv="x">${L("إغلاق", "Close")}</button></div>
    <div class="pv-b"><label class="pv-drop"><input type="file" accept="video/*" multiple><b>🎬 ${L("اختر الفيديوهات أو اسحبها هنا", "Choose the videos or drop them here")}</b><br><span class="t-sub">${L("يتم التعرف عليها من اسم الملف", "Matched by file name")}</span></label><div class="pv-l">${L("… جارٍ التحميل", "Loading…")}</div></div></div>`;
  document.body.appendChild(d); const list = d.querySelector(".pv-l"), row = i => list.querySelector(`[data-v="${CSS_esc(i)}"]`), shut = () => { if (busy && !confirm(L("المعاينات لم تكتمل بعد. إغلاق؟", "Previews are not finished yet. Close?"))) return; d.remove(); };
  d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-pv=x]")) shut(); });
  let films = []; try { const r = await call({ action: "portal_media", token: client.token }); if (!r.ok) throw new Error(r.error); Object.keys(r.media).forEach(p => r.media[p].filter(x => x.k === "v").forEach(x => { if (!films.some(y => y.i === x.i)) films.push({ ...x, pid: p }); })); } catch (e) { list.innerHTML = `<div class="pv-s bad">${L("تعذّر تحميل قائمة الأفلام، حاول مرة أخرى.", "Couldn't load the film list, try again.")}</div>`; return; }
  const pn = f => { const p = items.find(x => String(x.id) === f.pid); return p ? p.title || p.name || "" : ""; };
  list.innerHTML = films.length ? films.map(f => `<div class="pv-r" data-v="${esc(f.i)}"><div class="pv-t" style="background-image:url('${thumb(f.i)}')"></div><div><div class="pv-n"><bdi>${esc(f.n)}</bdi></div><div class="pv-s${f.p ? " ok" : ""}">${f.p ? L("✓ له غلاف ومعاينة", "✓ Has a cover and preview") : `<bdi>${esc(pn(f))}</bdi>`}</div></div><div class="pv-a"></div></div>`).join("") : `<div class="pv-s">${L("لا توجد فيديوهات في روابط تسليم هذا العميل بعد.", "No videos in this client's delivery links yet.")}</div>`;
  const say = (f, t, c = "", pct) => { const r = row(f.i); if (!r) return; r.querySelector(".pv-s").className = "pv-s " + c; r.querySelector(".pv-s").innerHTML = t + (pct == null ? "" : `<div class="pv-p"><i style="width:${Math.round(pct * 100)}%"></i></div>`); };
  const norm = n => String(n).toLowerCase().normalize("NFC").replace(/\.[a-z0-9]{2,4}$/, "").replace(/\s*\(\d+\)$/, "").replace(/[\s_\-–]+/g, " ").trim();
  async function make(f, S, cover) {   // S: the opened film with its studied moments
    const bar = (a, b) => p => say(f, a, "", b[0] + (b[1] - b[0]) * p); const t0 = cover == null ? begin(S.fr, S.v.duration, best(S.fr).t) : Math.max(0, Math.min(cover - .4, S.v.duration - SEC - .1)), ct = cover == null ? best(S.fr).t : cover;
    const img = await still(S.v, ct, 1600, .84); row(f.i).querySelector(".pv-t").style.backgroundImage = `url('${URL.createObjectURL(img)}')`;
    const clip = await record(S.v, t0, bar(L("نصنع المعاينة المتحركة…", "Making the moving preview…"), [.45, .85]));
    say(f, L("جارٍ الحفظ…", "Saving…"), "", .92); const r = await call({ action: "clip_save", id: f.pid, vid: f.i, poster: await b64(img), clip: clip ? await b64(clip) : "", mime: clip ? clip.type : "" }); if (!r.ok) throw new Error(r.error);
    say(f, L("✓ تم الحفظ", "✓ Saved"), "ok"); S.at = ct; frames(f, S);
  }
  async function frames(f, S) {   // other covers to choose from
    const a = row(f.i).querySelector(".pv-a"); a.innerHTML = `<button type="button" class="mini">${L("غيّر اللقطة", "Change frame")}</button>`;
    a.firstChild.onclick = async () => { let s = row(f.i).querySelector(".pv-f"); if (s) { s.remove(); return; } s = document.createElement("div"); s.className = "pv-f"; row(f.i).appendChild(s); const pick = S.fr.filter(x => x.m > 14).sort((x, y) => y.score - x.score).slice(0, 12).sort((x, y) => x.t - y.t);
      for (const m of pick) { const u = URL.createObjectURL(await still(S.v, m.t, 260, .7)), b = document.createElement("button"); b.type = "button"; b.innerHTML = `<img src="${u}" alt="">`; if (Math.abs(m.t - S.at) < .05) b.className = "on"; b.setAttribute("aria-label", Math.round(m.t) + "s"); b.onclick = () => queue(async () => { s.remove(); try { await make(f, S, m.t); } catch (e) { fail(f, e); } }); s.appendChild(b); } };
  }
  const fail = (f, e) => { console.log(e); say(f, /FORMAT/.test(e && e.message) ? L("المتصفح لا يفتح هذا النوع. استخدم نسخة MP4 ‏(H.264).", "This browser can't open that format. Use an MP4 (H.264) copy.") : L("لم يكتمل، حاول مرة أخرى", "Did not finish, try again") + ` (${esc(String(e && e.message || e)).slice(0, 60)})`, "bad"); };
  let chain = Promise.resolve(); const queue = fn => { busy = true; const me = chain = chain.then(fn).catch(e => console.log(e)).then(() => { if (chain === me) busy = false; }); return me; };
  const run = (f, file) => { say(f, L("في الانتظار…", "Waiting…")); queue(async () => { try { say(f, L("نبحث عن أفضل لقطة…", "Finding the best frame…"), "", .02); const v = await openVideo(file); const fr = await study(v, p => say(f, L("نبحث عن أفضل لقطة…", "Finding the best frame…"), "", .02 + p * .42)); await make(f, { v, fr }); } catch (e) { fail(f, e); } }); };
  const take = files => [...files].forEach(file => { const n = norm(file.name), f = films.find(x => norm(x.n) === n) || films.find(x => x.s && x.s === file.size); if (f) return run(f, file); if (!films.length) return;
    const q = document.createElement("div"); q.className = "pv-r"; q.innerHTML = `<div class="pv-t"></div><div><div class="pv-n"><bdi>${esc(file.name)}</bdi></div><div class="pv-s">${L("لم نجد فيلمًا بهذا الاسم. أي فيلم هو؟", "No film with this name. Which one is it?")}</div></div><select class="pv-a"><option value="">${L("اختر…", "Choose…")}</option>${films.map((x, k) => `<option value="${k}">${esc(x.n)}</option>`).join("")}</select>`; list.prepend(q); q.querySelector("select").onchange = e => { if (e.target.value !== "") { run(films[+e.target.value], file); q.remove(); } }; });
  const drop = d.querySelector(".pv-drop"), inp = drop.querySelector("input"); inp.onchange = () => { take(inp.files); inp.value = ""; };
  ["dragover", "dragenter"].forEach(k => d.addEventListener(k, e => { e.preventDefault(); drop.classList.add("over"); })); ["dragleave", "drop"].forEach(k => d.addEventListener(k, e => { e.preventDefault(); drop.classList.remove("over"); })); d.addEventListener("drop", e => take(e.dataTransfer.files));
}
const CSS_esc = s => (window.CSS && window.CSS.escape ? window.CSS.escape(s) : s);
window.RmPrev = { open };
})();
