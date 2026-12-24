/* Remotion client portal — the screening room.
   One idea runs through it: the O of Remotion. It draws itself, opens like a lens, times the hero, measures progress and starts the premiere. */
(function () {
"use strict";
const CSS = `
html.cine,html.cine body{background:#050507;color-scheme:dark}
html.cine body{overflow-x:hidden}
#portal.cine{--ink:#F4F6F9;--mute:#A3ABB8;--dim:#6C7482;--line:rgba(255,255,255,.12);--c1:#1FE6EA;--c2:#0E94EA;--c3:#055EF6;--amb:20,60,110;--pad:max(clamp(18px,4.6vw,72px),calc((100vw - 1780px)/2));
  color:var(--ink);background:#050507;min-height:100svh;font-family:"Poppins","IBM Plex Sans Arabic",sans-serif;font-size:15px;line-height:1.6;-webkit-font-smoothing:antialiased}
html[lang=ar] #portal.cine{font-family:"IBM Plex Sans Arabic","Poppins",sans-serif}
.cine *{box-sizing:border-box}.cine button,.cine a{font:inherit;color:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent}.cine button{background:none;border:0;padding:0;cursor:pointer;text-align:start}
.cine :focus-visible{outline:2px solid var(--c1);outline-offset:4px;border-radius:8px}
.cine h1,.cine h2,.cine h3,.cine p{margin:0}
.cine bdi{unicode-bidi:isolate}

/* bar */
.cn-bar{position:absolute;inset-inline:0;top:0;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px var(--pad)}
#portal.cine .wm{color:#F4F6F9}.cn-bar .wm{font-size:21px}.cn-bar .lang-btn,.cn-x{background:rgba(10,12,18,.42);border:1px solid var(--line);border-radius:99px;padding:7px 15px;font-size:12.5px;color:var(--ink);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}

/* hero */
.cn-hero{position:relative;min-height:100svh;display:grid;align-items:end;overflow:hidden;isolation:isolate}
.cn-lay{position:absolute;inset:0;opacity:0;transition:opacity 1.3s ease;z-index:-1}.cn-lay.on{opacity:1}
.cn-back{position:absolute;inset:-12%;background-size:cover;background-position:center;filter:blur(46px) saturate(1.25) brightness(.5)}
.cn-lay .cn-pic{position:absolute;overflow:hidden}
.cn-lay.tall .cn-pic{inset-inline-end:max(clamp(40px,9vw,150px),calc((100vw - 1480px)/2));top:50%;height:min(76svh,880px);aspect-ratio:var(--r);transform:translateY(-50%);border-radius:18px;box-shadow:0 40px 120px -20px rgba(var(--amb),.75),0 0 0 1px rgba(255,255,255,.09)}
.cn-lay.wide .cn-pic{inset:0}
.cn-pic>*{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.cn-pic img{animation:cnpush 14s ease-out both}@keyframes cnpush{from{transform:scale(1.09)}to{transform:scale(1)}}
.cn-pic video{opacity:0;transition:opacity .9s}.cn-pic video.on{opacity:1}
.cn-shade{position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,#050507 0%,rgba(5,5,7,.62) 30%,rgba(5,5,7,.05) 62%,rgba(5,5,7,.5) 100%)}
.cn-copy{padding:120px var(--pad) clamp(26px,5vh,56px);display:flex;flex-direction:column;gap:16px;max-width:min(calc(var(--pad)*2 + 980px),100%);min-width:0}
.cn-hey{font-size:clamp(14px,1.3vw,17px);color:var(--mute)}.cn-hey b{color:var(--ink);font-weight:600}
.cn-h1{font-size:clamp(36px,6.4vw,92px);line-height:1.04;font-weight:600;letter-spacing:-.028em;text-wrap:balance;overflow-wrap:anywhere;max-width:12ch;min-height:1.04em}
.cn-h1.long{font-size:clamp(30px,4.7vw,66px);max-width:16ch}html[lang=ar] .cn-h1:not(.lat){letter-spacing:0;line-height:1.22}
.cn-sub{color:var(--mute);font-size:14.5px;display:flex;flex-wrap:wrap;gap:4px 18px}
.cn-act{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:6px}
.cn-play{display:inline-flex!important;align-items:center;gap:12px;background:#fff!important;color:#07090D!important;border-radius:99px;padding:13px 26px 13px 22px!important;font-weight:600!important;font-size:15px;transition:transform .35s cubic-bezier(.2,.9,.2,1),box-shadow .35s}
html[dir=rtl] .cn-play{padding:13px 22px 13px 26px!important}
.cn-play:hover{transform:scale(1.035);box-shadow:0 14px 50px -8px rgba(var(--amb),.9)}
.cn-ghost{display:inline-flex!important;align-items:center;gap:9px;border:1px solid rgba(255,255,255,.26)!important;border-radius:99px;padding:12px 20px!important;font-weight:500!important;font-size:14px;background:rgba(10,12,18,.35)!important;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);transition:background .25s}.cn-ghost:hover{background:rgba(255,255,255,.14)!important}
.cn-ico{width:18px;height:18px;flex:none}
.cn-pick{display:flex;gap:10px;margin-top:14px;flex-wrap:wrap}
.cn-dot{position:relative;width:52px;height:52px;border-radius:50%;flex:none;opacity:.62;transition:opacity .3s}.cn-dot:hover,.cn-dot.on{opacity:1}
.cn-dot span{position:absolute;inset:6px;border-radius:50%;background:#131722 center/cover;overflow:hidden}
.cn-dot svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}.cn-dot circle{fill:none;stroke-width:2.6}
.cn-dot .t{stroke:rgba(255,255,255,.2)}.cn-dot .f{stroke:url(#cnG);stroke-dasharray:151;stroke-dashoffset:151;stroke-linecap:round}
.cn-dot.on .f{animation:cntime var(--sec,8s) linear forwards}@keyframes cntime{to{stroke-dashoffset:0}}

/* sections */
.cn-sec{padding:clamp(44px,7vw,92px) var(--pad) 0}
.cn-h2{font-size:clamp(22px,2.7vw,36px);font-weight:600;letter-spacing:-.018em;line-height:1.25;margin-bottom:clamp(18px,2.4vw,30px)!important}html[lang=ar] .cn-h2{letter-spacing:0}
.cn-now{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));column-gap:clamp(20px,4vw,60px);border-bottom:1px solid var(--line)}
.cn-job{display:flex;align-items:center;gap:20px;padding:24px 0;min-width:0;border-top:1px solid var(--line)}
.cn-job>div:last-child{min-width:0;display:flex;flex-direction:column;gap:4px;align-items:flex-start}
.cn-ring{position:relative;width:86px;height:86px;flex:none}.cn-ring svg{width:100%;height:100%;transform:rotate(-90deg)}.cn-ring circle{fill:none;stroke-width:9}
.cn-ring .t{stroke:rgba(255,255,255,.1)}.cn-ring .f{stroke:url(#cnG);stroke-dasharray:251.3;transition:stroke-dashoffset 1.6s cubic-bezier(.2,.8,.2,1)}
.cn-ring b{position:absolute;inset:0;display:grid;place-items:center;font-family:"Poppins";font-size:19px;font-weight:600;direction:ltr}
.cn-jt{font-size:17px;font-weight:600;line-height:1.35;overflow-wrap:anywhere}.cn-js{color:var(--mute);font-size:13.5px}
.cn-link{color:var(--c1)!important;font-weight:600!important;font-size:14px;margin-top:4px;border-bottom:1px solid transparent}.cn-link:hover{border-color:currentColor}

/* wall: every film keeps its own shape */
.cn-wall{display:flex;flex-wrap:wrap;gap:clamp(20px,2.6vw,38px) clamp(12px,1.5vw,24px)}
.cn-wall::after{content:"";flex:1e6 0 0}
.cn-t{flex:var(--r) 1 calc(var(--r)*var(--h));min-width:0;max-width:calc(var(--r)*var(--h)*1.45);--h:max(clamp(250px,33vw,470px),var(--fill,0px))}
.cn-f{position:relative;display:block;width:100%;aspect-ratio:var(--r);border-radius:12px;background:#0C0F16;isolation:isolate}
.cn-f .cn-pic{position:absolute;inset:0;border-radius:inherit;overflow:hidden;transition:transform .6s cubic-bezier(.2,.8,.2,1),box-shadow .6s;z-index:1}
.cn-f .cn-pic img{animation:none;transition:transform 6s cubic-bezier(.15,.6,.2,1)}
.cn-f.stack::before,.cn-f.stack::after{content:"";position:absolute;inset-inline:5%;top:-9px;height:40px;border-radius:12px;background:#1B2230;z-index:0}.cn-f.stack::after{inset-inline:10%;top:-17px;background:#121722;z-index:-1}
.cn-go{position:absolute;inset:0;margin:auto;width:74px;height:74px;z-index:2;opacity:0;transform:scale(.8);transition:.4s cubic-bezier(.2,.9,.2,1)}.cn-go circle{fill:rgba(5,5,7,.45);stroke:url(#cnG);stroke-width:5;stroke-dasharray:283;stroke-dashoffset:283;transition:stroke-dashoffset .7s ease}
.cn-tag{position:absolute;z-index:2;bottom:10px;inset-inline-end:10px;background:rgba(5,5,7,.66);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-radius:7px;padding:3px 9px;font-size:12px;font-weight:500;color:#fff}
.cn-new{position:absolute;z-index:2;top:10px;inset-inline-start:10px;background:#fff;color:#07090D;border-radius:7px;padding:3px 10px;font-size:12px;font-weight:600}
@media(hover:hover){.cn-f:hover .cn-pic{transform:translateY(-5px);box-shadow:0 34px 70px -26px rgba(var(--c,14,148,234),.85)}.cn-f:hover .cn-pic img{transform:scale(1.09)}.cn-f:hover .cn-go{opacity:1;transform:none}.cn-f:hover .cn-go circle{stroke-dashoffset:0}}
.cn-f:focus-visible .cn-go{opacity:1;transform:none}
.cn-cap{padding-top:12px;display:flex;flex-direction:column;gap:1px;min-width:0}.cn-cap b{font-weight:600;font-size:15px;line-height:1.4;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.cn-cap span{color:var(--dim);font-size:13px}
/* a film with no usable picture yet gets a drawn title card */
.cn-card{display:flex;flex-direction:column;justify-content:flex-end;padding:8%;background:radial-gradient(120% 80% at var(--px,80%) var(--py,10%),#0F3A6E 0%,#0A1830 42%,#070A12 78%);color:#fff;container-type:inline-size}
.cn-card svg{position:absolute;width:118%;aspect-ratio:1;inset-inline-start:var(--ox,30%);top:var(--oy,-22%);opacity:.95}
.cn-card b{position:relative;font-weight:600;font-size:clamp(17px,12cqi,54px);line-height:1.12;letter-spacing:-.02em;overflow-wrap:anywhere;text-wrap:balance}
.cn-card i{position:relative;font-style:normal;color:rgba(255,255,255,.62);font-size:clamp(11px,5cqi,16px);margin-top:6px}

.cn-shelf{display:flex;gap:16px;overflow-x:auto;scrollbar-width:none;padding-bottom:6px;margin-inline:calc(var(--pad)*-1);padding-inline:var(--pad);scroll-snap-type:x proximity}.cn-shelf::-webkit-scrollbar{display:none}
.cn-doc{flex:none;scroll-snap-align:start;scroll-margin-inline:var(--pad);width:min(290px,70vw)}.cn-doc .p{display:block;height:170px;border-radius:10px;background:#10141d center/contain no-repeat;border:1px solid var(--line);transition:border-color .3s}.cn-doc:hover .p{border-color:rgba(255,255,255,.4)}
.cn-doc b{display:block;font-weight:500;font-size:14px;margin-top:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cn-empty{color:var(--mute)}
.cn-foot{margin-top:clamp(60px,9vw,120px);padding:34px var(--pad) calc(34px + env(safe-area-inset-bottom));border-top:1px solid var(--line);display:flex;flex-wrap:wrap;gap:16px 30px;align-items:center;justify-content:space-between;color:var(--dim);font-size:13px}
.cn-foot .wm{font-size:24px;color:var(--ink)}.cn-foot nav{display:flex;flex-wrap:wrap;gap:6px 22px;direction:ltr}.cn-foot nav a{color:var(--mute)}.cn-foot nav a:hover{color:var(--ink)}
.cn-foot button{color:var(--mute)}

/* player */
.cn-pl{position:fixed;inset:0;z-index:60;background:#000;display:grid;grid-template-rows:auto minmax(0,1fr) auto;opacity:0;visibility:hidden;transition:opacity .45s,visibility .45s}.cn-pl.on{opacity:1;visibility:visible}
.cn-pl .cn-back{inset:-10%;filter:blur(80px) saturate(1.4) brightness(.34);transition:background-image .6s}
.cn-pl>*{position:relative;min-width:0}.cn-pl>.cn-back{position:absolute}
.cn-ptop{display:flex;align-items:center;gap:16px;padding:calc(16px + env(safe-area-inset-top)) clamp(14px,3vw,34px) 14px}.cn-ptop>div{min-width:0;flex:1}.cn-ptop b{display:block;font-size:16px;font-weight:600;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cn-ptop span{color:var(--mute);font-size:13px}
.cn-x{width:44px;height:44px;display:grid!important;place-items:center;padding:0!important;flex:none}
.cn-stage{display:grid;place-items:center;container-type:size;margin-inline:clamp(0px,3vw,34px)}
.cn-scr{position:relative;width:min(100cqw,calc(100cqh*var(--r)));aspect-ratio:var(--r);background:#000;border-radius:12px;overflow:hidden;box-shadow:0 40px 140px -30px rgba(var(--c,14,148,234),.7)}
.cn-scr iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#000}
.cn-wait{position:absolute;inset:0;display:grid;place-items:center;background:#000 center/cover;transition:opacity .6s;pointer-events:none}.cn-wait.off{opacity:0}.cn-wait svg{width:74px;height:74px;animation:cnspin 1.3s linear infinite}@keyframes cnspin{to{transform:rotate(360deg)}}
.cn-pbot{display:flex;align-items:center;gap:12px;padding:14px clamp(14px,3vw,34px) calc(18px + env(safe-area-inset-bottom));min-height:78px}
.cn-rail{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;flex:1;min-width:0;padding:3px}.cn-rail::-webkit-scrollbar{display:none}
.cn-rail button{flex:none;height:48px;min-width:48px;aspect-ratio:var(--r);max-width:110px;border-radius:8px;background:#151a25 center/cover;opacity:.5;transition:.25s;display:grid;place-items:center;font-size:13px;font-weight:600;font-family:"Poppins"}.cn-rail button.on{opacity:1;box-shadow:0 0 0 2px var(--c1)}.cn-rail button:hover{opacity:1}

/* opening + premiere */
@property --iris{syntax:'<length>';inherits:true;initial-value:0px}
.cn-in{position:fixed;inset:0;z-index:80;display:grid;place-items:center;background:#050507;color:#fff;--iris:0px}
.cn-in.open{-webkit-mask:radial-gradient(circle at 50% 50%,transparent calc(var(--iris) - 1px),#000 var(--iris));mask:radial-gradient(circle at 50% 50%,transparent calc(var(--iris) - 1px),#000 var(--iris));animation:cniris 1.25s cubic-bezier(.7,0,.2,1) forwards;pointer-events:none}@keyframes cniris{from{--iris:0px}to{--iris:125vmax}}
.cn-o{width:min(38vw,190px);aspect-ratio:1;transform:rotate(-90deg)}.cn-o circle{fill:none;stroke-width:17;stroke-linecap:butt}
.cn-in .cn-o .f{stroke-dasharray:256;stroke-dashoffset:256;animation:cndraw 1.5s cubic-bezier(.6,0,.2,1) .15s forwards}@keyframes cndraw{to{stroke-dashoffset:0}}
.cn-in.wait .cn-o{animation:cnturn 2.6s linear infinite}@keyframes cnturn{to{transform:rotate(270deg)}}
.cn-in.open .cn-o{animation:cngrow 1.25s cubic-bezier(.7,0,.2,1) forwards}@keyframes cngrow{to{transform:rotate(-90deg) scale(14)}}
.cn-with{position:absolute;bottom:13svh;inset-inline:20px;text-align:center;font-size:clamp(17px,2.2vw,24px);font-weight:500;display:flex;justify-content:center;align-items:baseline;gap:.6em;flex-wrap:wrap;opacity:0;animation:cnup .9s ease .8s forwards;direction:ltr}.cn-with span{color:var(--dim)}@keyframes cnup{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.cn-in.open .cn-with{animation:none;opacity:0;transition:opacity .3s}
.cn-pr{position:fixed;inset:0;z-index:70;background:#030304;display:grid;place-items:center;align-content:center;justify-items:center;gap:22px;padding:30px;text-align:center;transition:opacity .7s;overflow:hidden}.cn-pr.off{opacity:0;pointer-events:none}
.cn-beam{position:absolute;inset:-12% -20% 0;background:radial-gradient(46% 78% at 50% 0,rgba(var(--c,60,130,220),.75),rgba(var(--c,60,130,220),.2) 52%,transparent 78%);-webkit-mask:conic-gradient(from 180deg at 50% -6%,#000 0deg,rgba(0,0,0,.75) 14deg,transparent 33deg,transparent 327deg,rgba(0,0,0,.75) 346deg,#000 360deg);mask:conic-gradient(from 180deg at 50% -6%,#000 0deg,rgba(0,0,0,.75) 14deg,transparent 33deg,transparent 327deg,rgba(0,0,0,.75) 346deg,#000 360deg);transform-origin:50% 0;animation:cnbeam 1.8s ease both,cnflick 5s linear 2s infinite}
.cn-beam::after{content:"";position:absolute;left:50%;top:9%;width:220px;height:120px;margin-left:-110px;background:radial-gradient(closest-side,#fff,rgba(var(--c,60,130,220),.6) 34%,transparent);filter:blur(14px)}@keyframes cnbeam{from{opacity:0;transform:scaleY(.25)}}@keyframes cnflick{0%,100%{opacity:1}48%{opacity:.86}52%{opacity:.97}70%{opacity:.9}}
.cn-pr>*:not(.cn-beam){position:relative}.cn-pr p{font-size:clamp(17px,2vw,22px);color:var(--mute);animation:cnup .9s ease .5s both}
.cn-pr h2{font-size:clamp(38px,7.4vw,104px);line-height:1.08;font-weight:600;letter-spacing:-.03em;max-width:14ch;text-wrap:balance;overflow-wrap:anywhere;animation:cnup 1s ease .75s both}html[lang=ar] .cn-pr h2:not(.lat){letter-spacing:0;line-height:1.25}
.cn-start{position:relative;width:124px;height:124px;margin-top:10px!important;display:grid!important;place-items:center;animation:cnup 1s ease 1.05s both;transition:scale .4s cubic-bezier(.2,.9,.2,1)}.cn-start:hover{scale:1.07}.cn-start svg.cn-o{position:absolute;inset:0;width:100%;height:100%}.cn-start circle{stroke-width:7}
.cine .cn-start:focus-visible{outline-offset:8px;border-radius:50%}.cn-start .cn-ico{width:38px;height:38px}.cn-start b{font-family:"Poppins";font-size:46px;font-weight:600}
.cn-later{color:var(--mute)!important;font-size:14px;padding:8px 14px!important;animation:cnup 1s ease 1.3s both}.cn-later:hover{color:#fff!important}
.cn-pr.count p,.cn-pr.count h2,.cn-pr.count .cn-later{opacity:0;animation:none;transition:opacity .4s}
.cn-start .s{stroke:#fff;stroke-dasharray:264;stroke-dashoffset:264}.cn-pr.count .s{animation:cndraw .8s linear 3}

@media(max-width:760px){
  .cn-bar{padding-block:calc(16px + env(safe-area-inset-top)) 16px}
  .cn-lay.tall .cn-pic{inset:0;height:auto;transform:none;border-radius:0;box-shadow:none;aspect-ratio:auto}
  .cn-lay.wide .cn-pic{inset:auto 0 auto 0;top:88px;aspect-ratio:var(--r)}
  .cn-shade{background:linear-gradient(0deg,#050507 4%,rgba(5,5,7,.8) 30%,rgba(5,5,7,0) 66%,rgba(5,5,7,.42) 100%)}
  .cn-copy{gap:12px}.cn-act>*{flex:0 1 auto}.cn-dot{width:46px;height:46px}
  .cn-t{--h:270px;max-width:none}.cn-t.w{flex-basis:100%}.cn-wall{gap:24px 12px}.cn-wall::after{flex:0 0 0}.cn-card svg{width:130%}
  .cn-stage{margin:0}.cn-scr{border-radius:0}.cn-pbot .cn-ghost span{display:none}.cn-pbot .cn-ghost{padding:12px!important}
  .cn-foot{flex-direction:column;align-items:flex-start}
}
@media(max-height:480px){.cn-copy{padding-top:74px;padding-bottom:16px;gap:9px}.cn-pick{margin-top:6px}}
@media(prefers-reduced-motion:reduce){.cine *,.cine *::before,.cine *::after{animation-duration:.01s!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01s!important}.cn-dot.on .f{animation:none!important;stroke-dashoffset:0}}
`;

const start = o => {
  const { L, LANG, root, isDone, stageOf, clean } = o, en = LANG === "en", $ = (s, r = root) => r.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches, touch = matchMedia("(hover:none)").matches, sleep = ms => new Promise(r => setTimeout(r, ms));
  const ls = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };
  const api = b => fetch(o.API, { method: "POST", credentials: "omit", redirect: "follow", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ token: o.token, ...b }) }).then(r => r.json()).then(r => { if (!r.ok) throw new Error(r.error || "error"); return r; });
  const latin = s => !/[\u0600-\u06FF]/.test(s);
  const P = '<path d="M8 5.2v13.6a.9.9 0 0 0 1.4.75l10.2-6.8a.9.9 0 0 0 0-1.5L9.4 4.45A.9.9 0 0 0 8 5.2z" fill="currentColor"/>', ico = (d, c = "") => `<svg class="cn-ico ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = { play: `<svg class="cn-ico" viewBox="0 0 24 24" aria-hidden="true">${P}</svg>`, down: ico('<path d="M12 4v11M7.5 11 12 15.5 16.5 11M5 20h14"/>'), x: ico('<path d="M6 6l12 12M18 6 6 18"/>'), next: ico('<path d="M9 5l7 7-7 7"/>'), prev: ico('<path d="M15 5l-7 7 7 7"/>') };
  const ring = (cls = "f", extra = "") => `<svg class="cn-o" viewBox="0 0 100 100" aria-hidden="true"><circle class="${cls}" cx="50" cy="50" r="40.7" stroke="url(#cnG)"/>${extra}</svg>`;
  const wm = o.wordmark;
  const day = s => { if (!s) return ""; const x = new Date(String(s).length > 10 || /^\d+$/.test(s) ? +s : s + "T00:00:00"); return isNaN(x) ? "" : x.toLocaleDateString(en ? "en-GB" : "ar-EG-u-nu-latn", { day: "numeric", month: "long", year: "numeric" }); };
  const mmss = d => d ? Math.floor(d / 60) + ":" + String(d % 60).padStart(2, "0") : "";
  // file name → a title a client can read
  const nice = n => String(n || "").replace(/\.[a-z0-9]{2,4}$/i, "").replace(/_+/g, " ").replace(/\b(final|v\s?\d+(\.\d+)?|4k|1080p?|outlined|modern|master|export|\d{1,3}s|\d+x\d+)\b/gi, " ").split(/\s+[-–|]\s+/).map(x => x.trim()).filter((x, k, all) => x && (all.length < 2 || !who().some(w => x.toLowerCase().split(/\s+/).includes(w)))).join(" - ").replace(/\s{2,}/g, " ").replace(/^[\s-]+|[\s-]+$/g, "").trim() || String(n).replace(/\.\w+$/, "");
  const who = () => String(D && D.name || "").toLowerCase().split(/\s+/).filter(w => w.length > 1);

  /* ---------- pictures ---------- */
  const memo = {}, bin = b => { const s = atob(b), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; };
  const jobs = []; let busy = 0; const turn = fn => new Promise((res, rej) => { jobs.push(() => fn().then(res, rej).finally(() => { busy--; pump(); })); pump(); }), pump = () => { while (busy < 3 && jobs.length) { busy++; jobs.shift()(); } };
  function saved(f, kind) {   // our own cover (p) or moving preview (c)
    const key = "/projects/_pv/" + f.i + "/" + kind + "/" + f.at;
    return memo[key] || (memo[key] = (async () => {
      let c = null; try { c = await caches.open("rm-portal-1"); const h = await c.match(key); if (h) return URL.createObjectURL(await h.blob()); } catch (e) {}
      const r = await turn(() => api({ action: "portal_clip", vid: f.i, kind })), b = new Blob([bin(r.b64)], { type: r.mime });
      if (c) c.put(key, new Response(b, { headers: { "Content-Type": r.mime } })).catch(() => {});
      return URL.createObjectURL(b);
    })().catch(e => { delete memo[key]; throw e; }));
  }
  const look = src => new Promise(res => { const i = new Image(); i.crossOrigin = "anonymous"; const t = setTimeout(() => res(null), 12000);
    i.onerror = () => { clearTimeout(t); res(null); };
    i.onload = () => { clearTimeout(t); let l = 90, c = [14, 100, 190]; try { const k = document.createElement("canvas"); k.width = k.height = 24; const x = k.getContext("2d", { willReadFrequently: true }); x.drawImage(i, 0, 0, 24, 24); const d = x.getImageData(0, 0, 24, 24).data; let s = 0, w = 1e-6, R = 0, G = 0, B = 0; for (let q = 0; q < d.length; q += 4) { const y = d[q] * .3 + d[q + 1] * .59 + d[q + 2] * .11, z = (Math.max(d[q], d[q + 1], d[q + 2]) - Math.min(d[q], d[q + 1], d[q + 2])) * y + 1; s += y; w += z; R += d[q] * z; G += d[q + 1] * z; B += d[q + 2] * z; } l = s / 576; c = [R / w, G / w, B / w].map(v => Math.round(Math.min(255, v * 1.15 + 14))); } catch (e) {} res({ src, w: i.naturalWidth, h: i.naturalHeight, l, c }); }; i.src = src; });
  async function pic(f) {   // decides what the film shows: our cover, Drive's frame if it is not nearly black, or a drawn title card
    if (f.look) return f.look;
    const drive = "https://lh3.googleusercontent.com/d/" + f.i; let v = null;
    if (f.p) try { v = await look(await saved(f, "p")); } catch (e) {}
    if (!v) { v = await look(drive + "=w1280"); if (v) { f.w = f.w || v.w; f.h = f.h || v.h; v.small = drive + "=w160"; } }
    if (v && !f.p && v.l < 22) v = { ...v, src: "" };
    f.look = v || { src: "", c: [14, 100, 190] }; f.r = Math.min(3, Math.max(.45, f.w && f.h ? f.w / f.h : v && v.w ? v.w / v.h : 9 / 16)); f.col = f.look.src ? f.look.c.join() : "14,110,220"; return f.look;
  }
  const seed = s => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const card = f => { const s = seed(f.i || f.title); return `<div class="cn-card" style="--px:${s % 90}%;--py:${s % 37}%;--ox:${[-46, 22, 40, -24][s % 4]}%;--oy:${[-26, -14, 8, -34][(s >> 3) % 4]}%">${ring("f", "").replace("/>", ' stroke-width="15" fill="none"/>')}<b dir="auto">${esc(f.title)}</b><i dir="auto">${esc(f.proj)}</i></div>`; };
  const face = f => f.look && f.look.src ? `<img src="${esc(f.look.src)}" alt="" decoding="async">` : card(f);

  /* ---------- opening ---------- */
  document.documentElement.classList.add("cine"); root.classList.add("cine");
  { const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); }
  const again = (() => { try { const k = "rm_in_" + o.token, v = sessionStorage.getItem(k); sessionStorage.setItem(k, "1"); return !!v; } catch (e) { return false; } })();
  root.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="cnG" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#1FE6EA"/><stop offset=".55" stop-color="#0E94EA"/><stop offset="1" stop-color="#055EF6"/></linearGradient></defs></svg><div id="cnPage"></div><div class="cn-in" id="cnIn">${ring()}<div class="cn-with" id="cnWith" hidden></div></div>`;
  const t0 = Date.now(), least = again || calm ? 300 : 2500, inn = $("#cnIn"); setTimeout(() => inn.isConnected && !inn.classList.contains("open") && inn.classList.add("wait"), 1900);
  const lens = () => { if (!inn.isConnected) return; inn.classList.remove("wait"); inn.classList.add("open"); setTimeout(() => inn.remove(), calm ? 60 : 1300); };

  /* ---------- data ---------- */
  let D = null, FILMS = [], DOCS = [], heroT = 0, heroN = 0;
  function build(media) {
    const q = D.name, its = D.items || [], seen = {}; FILMS = []; DOCS = [];
    const order = its.slice().sort((a, b) => (+b.deliveredAt || 0) - (+a.deliveredAt || 0) || String(b.due || "").localeCompare(String(a.due || "")));
    order.forEach(p => { const list = (media && media[p.id]) || [], v = list.filter(x => x.k === "v"), name = clean(p, q);
      p.label = name; p.films = [];
      v.forEach(x => { if (seen[x.i]) return; seen[x.i] = 1; const t = nice(x.n); const f = { ...x, pid: p.id, title: v.length === 1 && !latin(name) ? name : t || name, proj: v.length === 1 && !latin(name) ? (p.name || "") : name, date: p.deliveredAt || p.due, done: isDone(p) }; p.films.push(f); FILMS.push(f); });
      list.filter(x => x.k === "p" || x.k === "i").forEach(x => { if (!seen[x.i]) { seen[x.i] = 1; DOCS.push({ ...x, title: nice(x.n), proj: name }); } }); });
  }
  const url = s => (String(s || "").match(/https?:\/\/\S+/) || [])[0];

  function page(loading) {
    const its = D.items || [], open = its.filter(p => !isDone(p)), done = its.filter(isDone).sort((a, b) => (+b.deliveredAt || 0) - (+a.deliveredAt || 0));
    const n = done.length, sum = [n ? (en ? `${n} delivered` : n === 1 ? "مشروع واحد تم تسليمه" : n === 2 ? "مشروعان تم تسليمهما" : `${n} ${n < 11 ? "مشاريع" : "مشروعًا"} تم تسليمها`) : "", open.length ? (en ? `${open.length} in progress` : open.length === 1 ? "مشروع واحد قيد التنفيذ" : open.length === 2 ? "مشروعان قيد التنفيذ" : `${open.length} قيد التنفيذ`) : ""].filter(Boolean);
    const wall = [];   // a series becomes one stacked tile, everything else shows every film
    its.slice().sort((a, b) => (+b.deliveredAt || 0) - (+a.deliveredAt || 0) || String(b.due || "").localeCompare(String(a.due || ""))).forEach(p => { if (p.films && p.films.length > 4) wall.push({ p, f: p.films[0], n: p.films.length }); else if (p.films && p.films.length) p.films.forEach(f => wall.push({ p, f })); else if (url(p.delivery) && !loading) wall.push({ p, link: url(p.delivery), f: { i: p.id, title: p.label || clean(p, D.name), proj: p.name || "", r: .8, col: "14,110,220" } }); });
    $("#cnPage").innerHTML = `
      <section class="cn-hero" id="cnHero"><div class="cn-bar">${wm}<button class="lang-btn" type="button" data-cn="lang">${en ? "عربي" : "English"}</button></div>
        <div class="cn-shade"></div><div class="cn-copy" id="cnCopy"><div class="cn-hey">${L("أهلًا", "Welcome")}، <b><bdi>${esc(D.name)}</bdi></b></div><h1 class="cn-h1 long">${L("أعمالك مع Remotion", "Your work with Remotion")}</h1><div class="cn-sub">${sum.map(x => `<span>${x}</span>`).join("")}</div></div></section>
      ${open.length ? `<section class="cn-sec"><h2 class="cn-h2">${L("نعمل عليه الآن", "In production now")}</h2><div class="cn-now">${open.map(p => { const v = Math.max(0, Math.min(100, +p.progress || 0)), st = stageOf(p.stage), rv = p.stage === "review", f = p.films && p.films[0]; return `<div class="cn-job"><div class="cn-ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="t" cx="50" cy="50" r="40"/><circle class="f" cx="50" cy="50" r="40" data-v="${v}" style="stroke-dashoffset:251.3"/></svg><b>${v}%</b></div><div><div class="cn-jt"><bdi>${esc(p.label || clean(p, D.name))}</bdi></div><div class="cn-js">${rv ? L("جاهز لملاحظاتك", "Ready for your notes") : esc(L(st.ar, st.en))}${p.due ? ` · ${L("التسليم", "Due")} ${day(p.due)}` : ""}</div>${f ? `<button type="button" class="cn-link" data-film="${esc(f.i)}">${L("شاهد النسخة الحالية", "Watch this version")}</button>` : ""}</div></div>`; }).join("")}</div></section>` : ""}
      ${wall.length ? `<section class="cn-sec"><h2 class="cn-h2">${L("أعمالك", "Your films")}</h2><div class="cn-wall">${wall.map(w => { const f = w.f, fresh = w.p.deliveredAt && Date.now() - w.p.deliveredAt < 12096e5 && isDone(w.p), tag = w.n ? (en ? `${w.n} films` : `${w.n} ${w.n < 11 ? "أفلام" : "فيلمًا"}`) : mmss(f.d);
        return `<div class="cn-t${(f.r || .56) > 1.1 ? " w" : ""}" style="--r:${(f.r || .5625).toFixed(4)};--c:${f.col || "14,110,220"}"><${w.link ? `a href="${esc(w.link)}" target="_blank" rel="noopener"` : `button type="button" data-film="${esc(f.i)}"`} class="cn-f${w.n ? " stack" : ""}" aria-label="${esc((w.link ? L("افتح", "Open") : L("شاهد", "Watch")) + " " + f.title)}"><div class="cn-pic">${face(f)}</div>${w.link ? "" : `<svg class="cn-go" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45"/><g transform="translate(27 26) scale(2)" color="#fff">${P}</g></svg>`}${fresh ? `<span class="cn-new">${L("جديد", "New")}</span>` : w.p.stage === "review" ? `<span class="cn-new">${L("بانتظار ملاحظاتك", "Your notes")}</span>` : ""}${tag ? `<span class="cn-tag">${tag}</span>` : ""}</${w.link ? "a" : "button"}><div class="cn-cap"><b><bdi>${esc(w.n ? w.p.label : f.title)}</bdi></b><span><bdi>${esc(w.n ? w.p.name || "" : f.proj)}</bdi></span></div></div>`; }).join("")}</div></section>` : loading ? `<section class="cn-sec"><h2 class="cn-h2">${L("أعمالك", "Your films")}</h2><p class="cn-empty">${L("نجهّز أفلامك للعرض…", "Getting your films ready…")}</p></section>` : ""}
      ${DOCS.length ? `<section class="cn-sec"><h2 class="cn-h2">${L("من وراء الفيلم", "Behind the films")}</h2><div class="cn-shelf">${DOCS.map(x => `<a class="cn-doc" href="https://drive.google.com/file/d/${esc(x.i)}/view" target="_blank" rel="noopener"><span class="p" style="background-image:url('https://lh3.googleusercontent.com/d/${esc(x.i)}=w600')"></span><b><bdi>${esc(x.title)}</bdi></b></a>`).join("")}</div></section>` : ""}
      <footer class="cn-foot">${wm}<nav><a href="https://myremotion.com" target="_blank" rel="noopener">myremotion.com</a><a href="https://instagram.com/remotion2025" target="_blank" rel="noopener">@remotion2025</a><a href="mailto:remotioncreative@gmail.com">remotioncreative@gmail.com</a>${D.drive ? `<a href="${esc(D.drive)}" target="_blank" rel="noopener"><bdi>${L("كل الملفات على Drive", "All files on Drive")}</bdi></a>` : ""}</nav></footer>`;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const c = e.target; c.style.strokeDashoffset = 251.3 * (1 - c.dataset.v / 100); io.unobserve(c); } }), { threshold: .4 }); root.querySelectorAll(".cn-ring .f").forEach(c => io.observe(c));
    fill(); if (FILMS.length) { hero(); motion(); }
  }

  // few films on a wide screen: let one row grow until it fills the width
  function fill() { const w = $(".cn-wall"); if (!w) return; const t = [...w.children], s = t.reduce((a, x) => a + (+x.style.getPropertyValue("--r") || .56), 0); w.style.setProperty("--fill", innerWidth > 900 ? Math.min((w.clientWidth - (t.length - 1) * 24) / s, innerHeight * .74, 680).toFixed(0) + "px" : "0px"); }
  addEventListener("resize", fill);

  /* ---------- hero: the latest films, timed by the ring ---------- */
  const heroFilms = () => { const one = {}, l = FILMS.filter(f => f.done || f.look && f.look.src), a = l.filter(f => f.look && f.look.src), b = a.length ? a : l; return b.filter(f => { const k = f.pid; one[k] = (one[k] || 0) + 1; return one[k] <= 2; }).slice(0, 5); };
  function hero() {
    const box = $("#cnHero"), H = heroFilms(); if (!box || !H.length) return; clearTimeout(heroT); box.querySelectorAll(".cn-lay").forEach(x => x.remove());
    H.forEach((f, k) => { const d = document.createElement("div"); d.className = "cn-lay " + (f.r > 1.15 ? "wide" : "tall"); d.style.cssText = `--r:${f.r.toFixed(4)};--amb:${f.col}`; const s = f.look.small || f.look.src; d.innerHTML = `${s ? `<div class="cn-back" style="background-image:url('${s}')"></div>` : ""}<div class="cn-pic">${face(f)}</div>`; box.prepend(d); f.lay = d; });
    const show = k => { heroN = k % H.length; const f = H[heroN], t = f.title, c = $("#cnCopy"); H.forEach(x => x.lay.classList.toggle("on", x === f)); root.style.setProperty("--amb", f.col);
      const img = f.lay.querySelector("img"); if (img) { img.style.animation = "none"; void img.offsetWidth; img.style.animation = ""; }
      c.innerHTML = `<div class="cn-hey">${L("أهلًا", "Welcome")}${en ? "," : "،"} <b><bdi>${esc(D.name)}</bdi></b></div><h1 class="cn-h1${t.length > 16 ? " long" : ""}${latin(t) ? " lat" : ""}"><bdi>${esc(t)}</bdi></h1><div class="cn-sub">${f.proj && f.proj !== t ? `<span><bdi>${esc(f.proj)}</bdi></span>` : ""}${f.date && f.done ? `<span>${L("تم التسليم", "Delivered")} ${day(f.date)}</span>` : ""}${f.d ? `<span>${mmss(f.d)}</span>` : ""}</div>
        <div class="cn-act"><button type="button" class="cn-play" data-film="${esc(f.i)}">${I.play}${L("شاهد الفيلم", "Watch film")}</button>${dl(f)}</div>
        ${H.length > 1 ? `<div class="cn-pick" role="group" aria-label="${L("أفلامك", "Your films")}">${H.map((x, j) => `<button type="button" class="cn-dot${j === heroN ? " on" : ""}" data-hero="${j}" aria-label="${esc(x.title)}"><span ${x.look.src ? `style="background-image:url('${x.look.small || x.look.src}')"` : 'style="background:linear-gradient(135deg,#0E94EA,#0A1830)"'}></span><svg viewBox="0 0 52 52"><circle class="t" cx="26" cy="26" r="24"/><circle class="f" cx="26" cy="26" r="24"/></svg></button>`).join("")}</div>` : ""}`;
      moving(f, f.lay.querySelector(".cn-pic")); clearTimeout(heroT); if (H.length > 1 && !calm) heroT = setTimeout(function tick() { if (document.hidden || $(".cn-pl.on") || $(".cn-pr:not(.off)") || inn.isConnected || scrollY > innerHeight * .7) { heroT = setTimeout(tick, 1500); return; } show(heroN + 1); }, 8000); };
    hero.show = show; show(Math.min(heroN, H.length - 1));
  }
  const dl = f => f.x ? `<span class="cn-js">${L("للمشاهدة فقط الآن", "View only for now")}</span>` : `<a class="cn-ghost" href="https://drive.google.com/uc?export=download&id=${encodeURIComponent(f.i)}" target="_blank" rel="noopener" aria-label="${L("تحميل", "Download")}">${I.down}<span>${L("تحميل", "Download")}</span></a>`;
  // lays the moving preview over the still
  async function moving(f, box) { if (!f.c || calm || !box) return null; let v = box.querySelector("video"); if (!v) { let s; try { s = await saved(f, "c"); } catch (e) { return null; } v = box.querySelector("video"); if (!v) { v = document.createElement("video"); v.muted = v.loop = v.playsInline = true; v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.src = s; v.onplaying = () => v.classList.add("on"); box.appendChild(v); } } v.play().catch(() => {}); return v; }
  function motion() {   // mouse: plays under the pointer · phone: plays the film in the middle of the screen
    const tiles = [...root.querySelectorAll(".cn-f[data-film]")], F = t => FILMS.find(f => f.i === t.dataset.film), stop = t => { const v = t.querySelector("video"); if (v) { v.pause(); v.classList.remove("on"); } };
    if (!touch) { tiles.forEach(t => { let on = 0; t.addEventListener("pointerenter", () => { on = 1; setTimeout(async () => { if (!on) return; await moving(F(t), t.querySelector(".cn-pic")); if (!on) stop(t); }, 130); }); t.addEventListener("pointerleave", () => { on = 0; stop(t); }); }); return; }
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? moving(F(e.target), e.target.querySelector(".cn-pic")) : stop(e.target)), { rootMargin: "-32% 0px -32% 0px", threshold: .01 }); tiles.forEach(t => io.observe(t));
  }

  /* ---------- player ---------- */
  let PL = null, cur = null, back = null;
  function play(id, silent) {
    const f = FILMS.find(x => x.i === id); if (!f) return; const p = D.items.find(x => x.id === f.pid), list = p && p.films.length > 1 ? p.films : heroSet(f); cur = f;
    if (!PL) { PL = document.createElement("div"); PL.className = "cn-pl"; PL.setAttribute("role", "dialog"); PL.setAttribute("aria-modal", "true"); root.appendChild(PL); }
    const was = PL.classList.contains("on"), look = f.look || {}; if (!was) back = document.activeElement;
    PL.style.setProperty("--c", f.col || "14,110,220"); PL.setAttribute("aria-label", f.title);
    PL.innerHTML = `<div class="cn-back" ${look.src ? `style="background-image:url('${look.small || look.src}')"` : ""}></div>
      <div class="cn-ptop"><div><b><bdi>${esc(f.title)}</bdi></b><span><bdi>${esc(f.proj)}</bdi>${f.date && f.done ? ` · ${day(f.date)}` : ""}</span></div><button type="button" class="cn-x" data-cn="close" aria-label="${L("إغلاق", "Close")}">${I.x}</button></div>
      <div class="cn-stage"><div class="cn-scr" style="--r:${(f.r || 16 / 9).toFixed(4)}"><iframe src="https://drive.google.com/file/d/${encodeURIComponent(f.i)}/preview" allow="autoplay; fullscreen; encrypted-media" allowfullscreen title="${esc(f.title)}"></iframe><div class="cn-wait" ${look.src ? `style="background-image:linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.45)),url('${look.src}')"` : ""}><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="url(#cnG)" stroke-width="9" stroke-dasharray="170 90" stroke-linecap="round"/></svg></div></div></div>
      <div class="cn-pbot"><div class="cn-rail">${list.length > 1 ? list.map((x, k) => `<button type="button" data-film="${esc(x.i)}" class="${x === f ? "on" : ""}" style="--r:${(x.r || 1).toFixed(3)};${x.look && x.look.src ? `background-image:url('${x.look.small || x.look.src}')` : ""}" aria-label="${esc(x.title)}">${x.look && x.look.src ? "" : k + 1}</button>`).join("") : ""}</div>${dl(f)}</div>`;
    const w = PL.querySelector(".cn-wait"), off = () => setTimeout(() => w.classList.add("off"), 700); PL.querySelector("iframe").addEventListener("load", off); setTimeout(off, 7000);
    const on = PL.querySelector(".cn-rail .on"); if (on) on.scrollIntoView({ block: "nearest", inline: "center" });
    void PL.offsetWidth; PL.classList.add("on"); document.documentElement.style.overflow = "hidden"; if (!was) { history.pushState({ cn: 1 }, ""); PL.querySelector(".cn-x").focus({ preventScroll: true }); }
  }
  const heroSet = f => FILMS.length > 1 ? FILMS.filter(x => { const p = D.items.find(y => y.id === x.pid); return x === f || p.films.length <= 4; }) : [f];
  function shut(fromPop) { if (!PL || !PL.classList.contains("on")) return; PL.classList.remove("on"); document.documentElement.style.overflow = ""; setTimeout(() => { if (!PL.classList.contains("on")) PL.innerHTML = ""; }, 460); if (!fromPop && history.state && history.state.cn) history.back(); if (back && back.isConnected) back.focus({ preventScroll: true }); }
  addEventListener("popstate", () => shut(true));
  addEventListener("keydown", e => { if (!PL || !PL.classList.contains("on")) return; if (e.key === "Escape") shut(); const b = [...PL.querySelectorAll(".cn-rail button")], k = b.findIndex(x => x.classList.contains("on")), d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0, n = d && b[k + (en ? d : -d)]; if (n) play(n.dataset.film); if (e.key === "Tab") { const q = [...PL.querySelectorAll("button,a,iframe")]; if (e.shiftKey && document.activeElement === q[0]) { e.preventDefault(); q[q.length - 1].focus(); } } });

  /* ---------- premiere: the first time a finished film is opened ---------- */
  function premiere() {
    const k = "rm_seen_" + o.token, seen = ls(k) || [], force = /[?&]premiere=1/.test(location.search);
    const p = D.items.filter(x => isDone(x) && x.films && x.films.length && (force || (!seen.includes(x.id) && Date.now() - (+x.deliveredAt || 0) < 18144e5))).sort((a, b) => (+b.deliveredAt || 0) - (+a.deliveredAt || 0))[0];
    if (!p) return false; const f = p.films.find(x => /final/i.test(x.n)) || p.films[0], t = p.films.length > 4 ? p.label : f.title, d = document.createElement("div"); d.className = "cn-pr"; d.style.setProperty("--c", f.col || "60,130,220"); d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true");
    d.innerHTML = `<div class="cn-beam"></div><p>${L("فيلمك جاهز", "Your film is ready")}</p><h2 class="${latin(t) ? "lat" : ""}" dir="auto">${esc(t)}</h2><button type="button" class="cn-start" aria-label="${L("ابدأ العرض", "Start the screening")}">${ring("f", '<circle class="s" cx="50" cy="50" r="42" fill="none"/>')}${I.play}</button><button type="button" class="cn-later">${L("ادخل إلى أعمالك", "Go to your films")}</button>`;
    const end = () => { d.classList.add("off"); setTimeout(() => d.remove(), 750); document.documentElement.style.overflow = ""; }, mark = () => ls(k, D.items.filter(isDone).map(x => x.id));
    d.querySelector(".cn-later").onclick = () => { mark(); end(); };
    d.querySelector(".cn-start").onclick = async e => { const b = e.currentTarget; b.onclick = null; mark(); if (!calm) { d.classList.add("count"); const g = b.querySelector(".cn-ico"); for (const n of [3, 2, 1]) { g ? g.remove() : 0; let c = b.querySelector("b"); if (!c) { c = document.createElement("b"); b.appendChild(c); } c.textContent = n; await sleep(800); } } play(f.i); document.documentElement.style.overflow = "hidden"; d.classList.add("off"); setTimeout(() => d.remove(), 750); };
    d.addEventListener("keydown", e => { if (e.key === "Escape") d.querySelector(".cn-later").click(); });
    root.appendChild(d); document.documentElement.style.overflow = "hidden"; d.tabIndex = -1; d.style.outline = "none"; d.focus({ preventScroll: true }); return true;
  }

  root.addEventListener("click", e => { const b = e.target.closest("[data-film],[data-hero],[data-cn]"); if (!b) return; if (b.dataset.film) play(b.dataset.film); else if (b.dataset.hero) hero.show(+b.dataset.hero); else if (b.dataset.cn === "close") shut(); else if (b.dataset.cn === "lang") o.setLang(en ? "ar" : "en"); });

  /* ---------- run ---------- */
  (async () => {
    const key = "rm_pm_" + o.token, old = ls(key); let shown = null;
    const media = api({ action: "portal_media" }).then(r => { ls(key, r.media); return r.media; }).catch(e => { console.log("media", e); return null; });
    try { D = (await api({ action: "portal" })).portal; } catch (e) { inn.remove(); root.querySelector("#cnPage").innerHTML = `<div class="pt-err">${/NOT_FOUND/.test(String(e && e.message)) ? L("هذا الرابط غير فعّال — اطلب رابطًا جديدًا.", "This link is no longer active — ask for a new one.") : L("تعذّر الاتصال الآن — حاول تحديث الصفحة.", "Couldn't connect — please refresh.")}</div>`; return; }
    document.title = D.name + " × Remotion"; const w = $("#cnWith"); if (w && !again) { w.innerHTML = `<bdi>${esc(D.name)}</bdi><span>×</span><b style="font-weight:600">Remotion</b>`; w.hidden = false; }
    const draw = async m => { build(m); await Promise.race([Promise.all(FILMS.map(f => pic(f).catch(() => 0))), sleep(6000)]); FILMS.forEach(f => { if (!f.look) { f.look = { src: "", c: [14, 100, 190] }; f.r = f.w && f.h ? f.w / f.h : 9 / 16; f.col = "14,110,220"; } }); page(false); shown = JSON.stringify(m); };
    let m = old || await Promise.race([media, sleep(6500)]);
    if (m) await draw(m); else { build(null); page(true); }
    const prem = m ? premiere() : false;
    await sleep(Math.max(0, least - (Date.now() - t0))); lens();
    const fresh = await media; if (fresh && JSON.stringify(fresh) !== shown) { const y = scrollY; if (PL && PL.classList.contains("on")) await new Promise(r => { const t = setInterval(() => { if (!PL.classList.contains("on")) { clearInterval(t); r(); } }, 500); }); await draw(fresh); scrollTo(0, y); if (!prem && !m) premiere(); }
    else if (!fresh && !m) page(false);
  })();
};
window.RmPortal = { start };
})();
