/* Remotion client portal — the screening room.
   One idea runs through it: the O of Remotion. It draws itself, opens like a lens onto the page, and then measures the work. */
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
#portal.cine .wm{display:inline-flex;align-items:baseline;font-family:"Poppins",sans-serif;font-weight:600;color:#F4F6F9;letter-spacing:-.005em;line-height:1;direction:ltr}.cine .wm .o{width:.98em;height:.98em;margin:0 .03em 0 .07em;transform:translateY(.13em);flex:none}.cn-bar .wm{font-size:21px}.cn-bar .lang-btn,.cn-x{background:rgba(10,12,18,.42);border:1px solid var(--line);border-radius:99px;padding:7px 15px;font-size:12.5px;color:var(--ink);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}

/* top: who, and where everything stands */
/* a word from the client, once something has been delivered */
.cn-rate{scroll-margin-top:24px}.cn-rb{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:28px clamp(32px,6vw,110px);border-top:2px solid rgba(255,255,255,.22);padding-top:clamp(30px,3.4vw,54px)}
.cn-rb h2{margin:0;font-size:clamp(28px,3vw,46px);line-height:1.25;font-weight:600;letter-spacing:0}.cn-rb>div>p{margin:14px 0 0;color:var(--mute);font-size:16px;line-height:1.8;max-width:42ch}
.cn-rf{display:grid;gap:18px}.cn-st{border:0;margin:0;padding:0;display:flex;flex-direction:row-reverse;justify-content:flex-end;gap:2px;width:max-content;direction:ltr}.cn-st input{position:absolute;opacity:0;width:1px;height:1px}.cn-st label{font-size:42px;line-height:1;padding:2px 5px;color:rgba(255,255,255,.2);cursor:pointer;transition:color .15s,transform .15s}.cn-st input:checked~label{color:#FFC93C}.cn-st input:focus-visible+label{outline:2px solid var(--c1);outline-offset:2px;border-radius:8px}
@media(hover:hover){.cn-st label:hover,.cn-st label:hover~label{color:#FFC93C}.cn-st label:hover{transform:scale(1.12)}}
.cn-rf label.f{display:grid;gap:8px;font-size:14px;color:var(--mute)}.cine .cn-rf textarea,.cine .cn-rf input.t{width:100%;box-sizing:border-box;background:rgba(10,13,20,.82);border:1px solid rgba(255,255,255,.2);border-radius:14px;color:var(--ink);font:inherit;font-size:16px;line-height:1.7;padding:13px 16px}.cn-rf textarea{min-height:128px;resize:vertical}.cn-rf textarea:focus,.cn-rf input.t:focus{outline:2px solid var(--c1);outline-offset:0;border-color:transparent}
.cn-rs{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px}.cine .cn-rs button{background:#F4F6F9;color:#07090D;border:0;border-radius:99px;padding:13px 30px;font:inherit;font-size:16px;font-weight:600;cursor:pointer}.cine .cn-rs button:hover{background:var(--c1)}.cine .cn-rs button:disabled{opacity:.55;cursor:default}.cn-rs span{flex:1 1 220px;font-size:13.5px;line-height:1.7;color:var(--mute)}.cn-rs span.bad{color:#FF9C9C}.cn-hp{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.cn-rf,.cn-st label{position:relative}
@media(max-width:760px){.cn-rb{grid-template-columns:minmax(0,1fr)}.cine .cn-rs button{width:100%;text-align:center}.cn-rs span{flex-basis:100%}}
.cn-ty b{display:block;font-size:30px;letter-spacing:4px;color:#FFC93C;direction:ltr;width:max-content;margin-bottom:14px}.cn-ty{grid-column:1/-1}
.cn-acts{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:26px}.cine .cn-acts .cn-all{margin-top:0}.cine .cn-acts .cn-say{background:rgba(255,255,255,.1);color:var(--ink);border:0;font-family:inherit;cursor:pointer}.cine .cn-acts .cn-say:hover{background:rgba(255,255,255,.2)}.cn-say i{font-style:normal;color:#FFC93C;font-size:19px;line-height:1}
#cnPage{position:relative;isolation:isolate}#cnRate,#cnFilms,.cn-foot,.cn-mast,.cn-board,.cn-top>.cn-more{position:relative;z-index:1}
/* the O travels with the page and draws itself, exactly as it does on myremotion.com */
.cn-orbit{position:fixed;left:50%;top:50%;width:min(80vh,max(62vw,360px));aspect-ratio:1;pointer-events:none;z-index:0;overflow:visible;will-change:transform;transform:translate(-50%,-50%) rotate(-90deg)}
.cn-orbit circle{fill:none}.cn-orbit .trk{stroke:rgba(255,255,255,.045);stroke-width:.35}.cn-orbit .arc{stroke:url(#cnG);stroke-width:5;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:100;opacity:.28}
.cn-top{position:relative;overflow:hidden;padding:clamp(120px,17vh,190px) var(--pad) clamp(34px,5vw,64px)}
.cn-back{position:absolute;inset:-12%;background-size:cover;background-position:center;filter:blur(46px) saturate(1.25) brightness(.5)}
.cn-top .cn-back{z-index:-2;opacity:0;transition:opacity 1.6s;filter:blur(60px) saturate(1.3) brightness(.62)}.cn-top .cn-back.on{opacity:1}.cn-top::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,#050507 2%,rgba(5,5,7,.55) 48%,rgba(5,5,7,.35))}
.cn-mast{display:flex;justify-content:space-between;align-items:flex-end;gap:30px}.cn-mast>div:first-child{min-width:0}
.cn-hey{font-size:clamp(16px,1.5vw,21px);color:var(--mute)}
.cn-h1{font-size:clamp(40px,7.4vw,112px);line-height:1.05;font-weight:600;letter-spacing:-.032em;text-wrap:balance;overflow-wrap:anywhere}html[lang=ar] .cn-h1:not(.lat){letter-spacing:0;line-height:1.25}
.cn-sum{font-size:clamp(16px,1.7vw,22px);line-height:1.6;margin-top:14px!important;max-width:34ch;text-wrap:pretty}
.cine .cn-all{display:inline-flex;align-items:center;gap:11px;margin-top:26px;background:#F4F6F9;color:#07090D;border-radius:99px;padding:13px 24px;font-size:16px;font-weight:600;transition:background .25s}.cine .cn-all:hover{background:var(--c1)}.cn-all .cn-ico{width:21px;height:21px}
.cine .cn-dir{display:inline-flex;align-items:center;gap:7px;margin-top:9px;padding:3px 0;font-size:13.5px;font-weight:500;color:#7FD3F7;transition:color .2s}.cine a.cn-dir:hover{color:#fff}.cn-dir .cn-ico{width:17px;height:17px}.cine .cn-sech .cn-dir{margin:0 0 clamp(18px,2vw,28px)}.cn-sech:has(.cn-dir) p{margin-bottom:9px!important}
.cn-ring{position:relative;width:62px;height:62px;flex:none}.cn-ring svg{width:100%;height:100%;transform:rotate(-90deg);display:block}.cn-ring circle{fill:none;stroke-width:9}
.cn-ring .t{stroke:rgba(255,255,255,.12)}.cn-ring .f{stroke:url(#cnG);stroke-dasharray:251.3;transition:stroke-dashoffset 1.7s cubic-bezier(.2,.8,.2,1) .2s}
.cn-ring b{position:absolute;inset:0;display:grid;place-items:center;font-family:"Poppins";font-size:14px;font-weight:600;direction:ltr}.cn-ring b .cn-ico{width:24px;height:24px;stroke-width:2.6;transform:none}
.cn-ring.all{width:clamp(120px,15vw,214px);height:clamp(120px,15vw,214px)}.cn-ring.all circle{stroke-width:12}.cn-ring.all b{align-content:center;font-size:clamp(30px,4vw,58px);line-height:1}.cn-ring.all b small{font:500 clamp(12px,1.1vw,15px)/1.4 "Poppins","IBM Plex Sans Arabic",sans-serif;color:var(--mute);margin-top:6px}
.cn-board{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,440px),1fr));column-gap:clamp(24px,4vw,64px);margin-top:clamp(34px,4.6vw,64px)}
.cine .cn-row{display:flex;align-items:center;gap:18px;padding:17px 0;border-top:1px solid var(--line);min-width:0;width:100%}.cn-row .x{min-width:0;flex:1}
.cn-row b.n{display:block;font-size:17px;font-weight:600;line-height:1.4;overflow-wrap:anywhere}.cn-row span.s{display:block;color:var(--mute);font-size:13.5px}.cn-row .st{text-align:end;font-size:13.5px;color:var(--mute);flex:none;max-width:42%}.cn-row .st b{display:block;color:var(--ink);font-weight:600}
button.cn-row{transition:background .25s}button.cn-row:hover .n{color:var(--c1)}
.cn-more{margin-top:18px!important}
/* films */
.cn-pic>*{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.cn-pic video{opacity:0;transition:opacity .9s}.cn-pic video.on{opacity:1}
.cn-ghost{display:inline-flex!important;align-items:center;gap:9px;border:1px solid rgba(255,255,255,.26)!important;border-radius:99px;padding:12px 20px!important;font-weight:500!important;font-size:14px;background:rgba(10,12,18,.35)!important;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);transition:background .25s}.cn-ghost:hover{background:rgba(255,255,255,.14)!important}
.cn-ico{width:18px;height:18px;flex:none}

/* sections */
.cn-sec{padding:clamp(44px,7vw,92px) var(--pad) 0}
.cn-h2{font-size:clamp(22px,2.7vw,36px);font-weight:600;letter-spacing:-.018em;line-height:1.25;margin-bottom:clamp(18px,2.4vw,30px)!important}html[lang=ar] .cn-h2{letter-spacing:0}

/* wall: every film keeps its own shape */
.cn-wall{display:flex;flex-wrap:wrap;gap:clamp(20px,2.6vw,38px) clamp(12px,1.5vw,24px)}
.cn-wall::after{content:"";flex:1e6 0 0}
.cn-t{flex:var(--r) 1 calc(var(--r)*var(--h));min-width:0;max-width:calc(var(--r)*var(--h)*1.45);--h:clamp(250px,33vw,470px)}
.cn-f{position:relative;display:block;width:100%;aspect-ratio:var(--r);border-radius:12px;background:#0C0F16;isolation:isolate}
.cn-f .cn-pic{position:absolute;inset:0;border-radius:inherit;overflow:hidden;transition:transform .6s cubic-bezier(.2,.8,.2,1),box-shadow .6s;z-index:1}
.cn-f .cn-pic img{transition:transform 6s cubic-bezier(.15,.6,.2,1)}
.cn-go{position:absolute;inset:0;margin:auto;width:74px;height:74px;z-index:2;opacity:0;transform:scale(.8);transition:.4s cubic-bezier(.2,.9,.2,1)}.cn-go circle{fill:rgba(5,5,7,.45);stroke:url(#cnG);stroke-width:5;stroke-dasharray:283;stroke-dashoffset:283;transition:stroke-dashoffset .7s ease}
.cn-tag{position:absolute;z-index:2;bottom:10px;inset-inline-end:10px;background:rgba(5,5,7,.66);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-radius:7px;padding:3px 9px;font-size:12px;font-weight:500;color:#fff}
.cn-new{position:absolute;z-index:2;top:10px;inset-inline-start:10px;background:#fff;color:#07090D;border-radius:7px;padding:3px 10px;font-size:12px;font-weight:600}
@media(hover:hover){.cn-f:hover .cn-pic{transform:translateY(-5px);box-shadow:0 34px 70px -26px rgba(var(--c,14,148,234),.85)}.cn-f:hover .cn-pic img{transform:scale(1.09)}.cn-f:hover .cn-go{opacity:1;transform:none}.cn-f:hover .cn-go circle{stroke-dashoffset:0}}
.cn-f:focus-visible .cn-go{opacity:1;transform:none}
.cn-cap{padding-top:12px;display:flex;align-items:flex-start;gap:10px;min-width:0}.cn-cap>div{flex:1;min-width:0}.cn-cap span{display:block}.cn-dn{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid var(--line);display:grid!important;place-items:center;color:var(--mute)!important;transition:.25s}.cn-dn:hover{color:#07090D!important;background:#fff;border-color:#fff}.cn-dn .cn-ico,.cn-dl .cn-ico{width:17px;height:17px}.cn-dl{display:inline-flex!important;align-items:center;gap:8px;border:1px solid var(--line);border-radius:99px;padding:8px 16px;font-size:13.5px;color:var(--mute)!important;transition:.25s}.cn-dl:hover{color:#07090D!important;background:#fff}
/* every project stands on its own: its name, a line above it, room around it */
.cn-groups{--fw:clamp(190px,14.4vw,262px);--in:18px;display:flex;flex-wrap:wrap;gap:clamp(48px,5.2vw,84px) clamp(36px,4.6vw,84px)}
.cn-g{min-width:0;display:flex;flex-direction:column;width:min(100%,calc(var(--n)*var(--fw) + (var(--m) - 1)*var(--in)))}
.cn-gh{border-top:2px solid rgba(255,255,255,.22);padding:15px 0 18px;}.cn-gh h3{font-size:19px;font-weight:600;line-height:1.35;letter-spacing:-.01em;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}html[lang=ar] .cn-gh h3{letter-spacing:0}
.cn-gh p{color:var(--mute);font-size:13.5px;margin-top:5px!important;line-height:1.55}html[dir=rtl] .cn-gh p bdi{text-align:right}html[dir=ltr] .cn-gh p bdi{text-align:left}.cn-gh p bdi{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cn-groups:not(.land) .cn-gh h3{-webkit-line-clamp:1}
.cn-gi{display:grid;grid-template-columns:var(--cols);gap:26px var(--in)}.cn-gi .cn-t{max-width:none}
.cn-groups.land{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,clamp(330px,27vw,480px)),1fr))}.cn-groups.land .cn-g{width:auto}.cn-groups.land .cn-gh{padding-bottom:16px}.cn-groups.land .one .cn-gi{grid-template-columns:minmax(0,1fr)}.cn-groups.land .cn-f{aspect-ratio:16/9}
.cn-groups+.cn-groups{margin-top:clamp(48px,5.2vw,84px)}
@media(min-width:1000px){.cn-groups.land .cn-g.many{grid-column:1/-1}.cn-groups.land .many .cn-gi{grid-template-columns:repeat(auto-fill,minmax(clamp(330px,27vw,480px),1fr));gap:34px clamp(36px,4.6vw,84px)}}
.cn-set{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(46%,clamp(150px,13.4vw,240px)),1fr));gap:clamp(28px,3vw,46px) clamp(14px,2vw,34px)}.cn-set.land{grid-template-columns:repeat(auto-fill,minmax(min(100%,clamp(300px,21vw,400px)),1fr))}.cn-set .cn-t{max-width:none}.cn-set.land .cn-f{aspect-ratio:16/9}
.cn-sech{border-top:2px solid rgba(255,255,255,.22);padding-top:18px}.cn-sech .cn-h2{margin-bottom:4px!important}.cn-sech p{color:var(--mute);font-size:14px;margin-bottom:clamp(20px,2.4vw,32px)!important}
.cn-cap b{font-weight:600;font-size:15px;line-height:1.4;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.cn-cap span{color:var(--dim);font-size:13px}
/* a film with no usable picture yet gets a drawn title card */
.cn-card{display:flex;flex-direction:column;justify-content:flex-end;padding:8%;background:radial-gradient(120% 80% at var(--px,80%) var(--py,10%),#0F3A6E 0%,#0A1830 42%,#070A12 78%);color:#fff;container-type:inline-size}
.cn-card svg{position:absolute;width:118%;aspect-ratio:1;inset-inline-start:var(--ox,30%);top:var(--oy,-22%);opacity:.95}
.cn-card b{position:relative;font-weight:600;font-size:clamp(17px,12cqi,54px);line-height:1.12;letter-spacing:-.02em;overflow-wrap:anywhere;text-wrap:balance}
.cn-card i{position:relative;font-style:normal;color:rgba(255,255,255,.62);font-size:clamp(11px,5cqi,16px);margin-top:6px}

/* one part per project: its name, then its films, then its storyboard and files */
.cn-pj{--fw:clamp(190px,14.4vw,262px);--dh:calc(var(--fw)*1.08);display:grid;grid-template-columns:clamp(210px,17vw,330px) minmax(0,1fr);gap:0 clamp(28px,3.4vw,64px);border-top:2px solid rgba(255,255,255,.22);padding-top:26px}.cn-pj+.cn-pj{margin-top:clamp(56px,6vw,104px)}
.cn-pj .cn-gh{border:0;padding:0}.cn-pj .cn-gh h3{font-size:clamp(22px,1.9vw,32px);line-height:1.25;-webkit-line-clamp:3}.cn-pj .cn-gh p{font-size:14.5px;margin-top:10px!important}.cn-pj .cn-gh p bdi{white-space:normal;margin-bottom:3px}.cn-pj .cn-gh .cn-dir{margin-top:14px;font-size:14.5px}
.cn-pb{display:flex;flex-wrap:wrap;align-items:flex-start;gap:34px clamp(26px,2.6vw,48px);min-width:0}
.cn-pf{display:flex;flex-wrap:wrap;gap:30px 18px;min-width:0}.cn-pf .cn-t{flex:none;width:var(--fw);max-width:100%}.cn-pf .cn-t.w{width:calc(var(--fw)*1.92)}
.cn-docs{display:flex;flex-wrap:wrap;align-items:flex-start;gap:26px 18px;min-width:0;flex:1 1 calc(var(--fw)*1.92)}
.cn-doc{width:min(100%,calc(var(--dh)*var(--r)));min-width:min(100%,190px)}.cn-doc .p{position:relative;display:block;width:min(100%,calc(var(--dh)*var(--r)));aspect-ratio:var(--r);border-radius:12px;overflow:hidden;background:#10141d;transition:transform .5s cubic-bezier(.2,.8,.2,1),box-shadow .5s}.cn-doc .p>*{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.cn-doc .p::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgba(255,255,255,.13)}
@media(hover:hover){.cn-doc .p:hover{transform:translateY(-5px);box-shadow:0 30px 60px -28px rgba(14,148,234,.8)}}
.cn-doc .cn-cap span{color:var(--mute)}
.cn-sec>.cn-docs{--fw:clamp(190px,14.4vw,262px);--dh:calc(var(--fw)*1.08);margin-top:34px}
@media(max-width:1100px){.cn-pj{display:block}.cn-pj .cn-gh{padding-bottom:22px}}
.cn-empty{color:var(--mute)}.pt-err{color:var(--mute);text-align:center;padding:34vh 20px 0;font-size:16px}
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
.cn-wait{position:absolute;inset:0;display:grid;place-items:center;background:#000 center/cover;transition:opacity .6s;pointer-events:none}.cn-wait.off{opacity:0}.cn-wait .cn-go{opacity:0;transform:scale(.8);width:96px;height:96px;transition:.5s}.cn-wait .cn-go circle{stroke-dashoffset:0}.cn-wait.ready .cn-go{opacity:1;transform:none}.cn-wait.ready .sp{opacity:0}.cn-wait .sp{transition:opacity .3s;width:74px;height:74px;animation:cnspin 1.3s linear infinite}@keyframes cnspin{to{transform:rotate(360deg)}}
.cn-pbot{display:flex;align-items:center;gap:12px;padding:14px clamp(14px,3vw,34px) calc(18px + env(safe-area-inset-bottom));min-height:78px}
.cn-rail{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;flex:1;min-width:0;padding:3px}.cn-rail::-webkit-scrollbar{display:none}
.cn-rail button{flex:none;height:48px;min-width:48px;aspect-ratio:var(--r);max-width:110px;border-radius:8px;background:#151a25 center/cover;opacity:.5;transition:.25s;display:grid;place-items:center;font-size:13px;font-weight:600;font-family:"Poppins"}.cn-rail button.on{opacity:1;box-shadow:0 0 0 2px var(--c1)}.cn-rail button:hover{opacity:1}

/* opening */
@property --iris{syntax:'<length>';inherits:true;initial-value:0px}
.cn-in{position:fixed;inset:0;z-index:80;display:grid;place-items:center;background:#050507;color:#fff;--iris:0px}
.cn-in.open{-webkit-mask:radial-gradient(circle at 50% 50%,transparent calc(var(--iris) - 1px),#000 var(--iris));mask:radial-gradient(circle at 50% 50%,transparent calc(var(--iris) - 1px),#000 var(--iris));animation:cniris 1.25s cubic-bezier(.7,0,.2,1) forwards;pointer-events:none}@keyframes cniris{from{--iris:0px}to{--iris:125vmax}}
.cn-o{width:min(38vw,190px);aspect-ratio:1;transform:rotate(-90deg)}.cn-o circle{fill:none;stroke-width:17;stroke-linecap:butt}
.cn-in .cn-o .f{stroke-dasharray:256;stroke-dashoffset:256;animation:cndraw 1.5s cubic-bezier(.6,0,.2,1) .15s forwards}@keyframes cndraw{to{stroke-dashoffset:0}}
.cn-in.wait .cn-o{animation:cnturn 2.6s linear infinite}@keyframes cnturn{to{transform:rotate(270deg)}}
.cn-in.open .cn-o{animation:cngrow 1.25s cubic-bezier(.7,0,.2,1) forwards}@keyframes cngrow{to{transform:rotate(-90deg) scale(14)}}
.cn-with{position:absolute;bottom:13svh;inset-inline:20px;text-align:center;font-size:clamp(17px,2.2vw,24px);font-weight:500;display:flex;justify-content:center;align-items:baseline;gap:.6em;flex-wrap:wrap;opacity:0;animation:cnup .9s ease .8s forwards;direction:ltr}.cn-with span{color:var(--dim)}@keyframes cnup{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.cn-in.open .cn-with{animation:none;opacity:0;transition:opacity .3s}

@media(max-width:760px){
  .cn-bar{padding-block:calc(16px + env(safe-area-inset-top)) 16px}
  .cn-mast{align-items:center;gap:16px}.cn-ring.all{width:104px;height:104px}.cn-ring.all b{font-size:27px}.cn-ring.all b small{font-size:10.5px;margin-top:3px}.cn-sum{font-size:15.5px}.cine .cn-row{gap:14px;padding:14px 0}
  .cn-t{--h:270px;max-width:none}.cn-t.w{flex-basis:100%}.cn-wall{gap:24px 12px}.cn-wall::after{flex:0 0 0}.cn-card svg{width:130%}
  .cn-stage{margin:0}.cn-scr{border-radius:0}.cn-pbot .cn-ghost span{display:none}.cn-pbot .cn-ghost{padding:12px!important}
  .cn-groups{--fw:100%;display:block}.cn-groups .cn-g{width:100%}.cn-groups .cn-g+.cn-g,.cn-groups+.cn-groups{margin-top:46px}.cn-gh{padding-bottom:14px}.cn-groups:not(.land) .cn-gh h3{-webkit-line-clamp:2}.cn-gh h3{font-size:18px}.cn-groups:not(.land) .cn-gi{grid-template-columns:repeat(2,minmax(0,1fr))}.cn-groups:not(.land) .many .cn-t.w{grid-column:1/-1}.cn-groups:not(.land) .one .cn-gi{display:block}.cn-groups:not(.land) .one .cn-t{display:grid;grid-template-columns:minmax(0,56%) minmax(0,1fr);gap:16px;align-items:end}.cn-groups:not(.land) .one .cn-cap{flex-direction:column;padding:0 0 4px}.cn-groups.land .cn-gi{grid-template-columns:minmax(0,1fr)}
  .cn-pj+.cn-pj{margin-top:58px}.cn-pj{padding-top:18px}.cn-pb{display:block}.cn-pf{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 14px}.cn-pf .cn-t{width:auto}.cn-pf .cn-t.w{width:auto;grid-column:1/-1}
  .cn-pf.solo{display:block}.cn-pf.solo .cn-t:not(.w){display:grid;grid-template-columns:minmax(0,56%) minmax(0,1fr);gap:16px;align-items:end}.cn-pf.solo .cn-t:not(.w) .cn-cap{flex-direction:column;padding:0 0 4px}
  .cn-docs{margin-top:28px;--dh:230px;gap:24px 14px}
  .cn-foot{flex-direction:column;align-items:flex-start}
}
@media(max-height:480px){.cn-top{padding-top:84px}}
@media(prefers-reduced-motion:reduce){.cine *,.cine *::before,.cine *::after{animation-duration:.01s!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01s!important}}
`;

const start = o => {
  const { L, LANG, root, isDone, stageOf, clean } = o, en = LANG === "en", $ = (s, r = root) => r.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches, touch = matchMedia("(hover:none)").matches, sleep = ms => new Promise(r => setTimeout(r, ms));
  const ls = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };
  const api = b => fetch(o.API, { method: "POST", credentials: "omit", redirect: "follow", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ token: o.token, ...b }) }).then(r => r.json()).then(r => { if (!r.ok) throw new Error(r.error || "error"); return r; });
  const latin = s => !/[\u0600-\u06FF]/.test(s);
  const P = '<path d="M8 5.2v13.6a.9.9 0 0 0 1.4.75l10.2-6.8a.9.9 0 0 0 0-1.5L9.4 4.45A.9.9 0 0 0 8 5.2z" fill="currentColor"/>', ico = (d, c = "") => `<svg class="cn-ico ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = { play: `<svg class="cn-ico" viewBox="0 0 24 24" aria-hidden="true">${P}</svg>`, down: ico('<path d="M12 4v11M7.5 11 12 15.5 16.5 11M5 20h14"/>'), x: ico('<path d="M6 6l12 12M18 6 6 18"/>'), next: ico('<path d="M9 5l7 7-7 7"/>'), prev: ico('<path d="M15 5l-7 7 7 7"/>'), dir: ico('<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2.2 2.4h6.8a2 2 0 0 1 2 2v7.6a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>') };
  const ring = (cls = "f", extra = "") => `<svg class="cn-o" viewBox="0 0 100 100" aria-hidden="true"><circle class="${cls}" cx="50" cy="50" r="40.7" stroke="url(#cnG)"/>${extra}</svg>`;
  const wm = o.wordmark;
  const day = s => { if (!s) return ""; const x = new Date(String(s).length > 10 || /^\d+$/.test(s) ? +s : s + "T00:00:00"); return isNaN(x) ? "" : x.toLocaleDateString(en ? "en-GB" : "ar-EG-u-nu-latn", { day: "numeric", month: "long", year: "numeric" }); };
  const mmss = d => d ? Math.floor(d / 60) + ":" + String(d % 60).padStart(2, "0") : "";
  // file name → a title a client can read
  const nice = n => String(n || "").replace(/\.[a-z0-9]{2,4}$/i, "").replace(/_+/g, " ").replace(/\b(final|v\s?\d+(\.\d+)?|4k|1080p?|outlined|modern|master|export|\d{1,3}s|\d{2,3}\s?fps|\d+x\d+)\b/gi, " ").replace(/\b(AR|EN)\b/g, " ").split(/\s+[-–|]\s+/).map(x => x.trim()).filter((x, k, all) => x && (all.length < 2 || !who().some(w => x.toLowerCase().split(/\s+/).includes(w)))).join(" - ").replace(/\s{2,}/g, " ").replace(/^[\s-]+|[\s-]+$/g, "").trim() || String(n).replace(/\.\w+$/, "");
  const who = () => String(D && D.name || "").toLowerCase().split(/\s+/).filter(w => w.length > 1);

  /* ---------- pictures ---------- */
  const memo = {}, bin = b => { const s = atob(b), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; };
  const jobs = []; let busy = 0; const turn = fn => new Promise((res, rej) => { jobs.push(() => fn().then(res, rej).finally(() => { busy--; pump(); })); pump(); }), pump = () => { while (busy < 3 && jobs.length) { busy++; jobs.shift()(); } };
  let ask = []; const poster = i => new Promise((res, rej) => { ask.push({ i, res, rej }); if (ask.length === 1) setTimeout(() => { const all = ask; ask = []; for (let k = 0; k < all.length; k += 6) { const q = all.slice(k, k + 6); turn(() => api({ action: "portal_posters", vids: q.map(x => x.i) })).then(r => q.forEach((x, j) => r.posters[j] ? x.res(r.posters[j]) : x.rej(new Error("NONE"))), e => q.forEach(x => x.rej(e))); } }, 40); });
  function saved(f, kind) {   // our own cover (p) or moving preview (c)
    const key = "/projects/_pv/" + f.i + "/" + kind + "/" + f.at;
    return memo[key] || (memo[key] = (async () => {
      let c = null; try { c = await caches.open("rm-portal-1"); const h = await c.match(key); if (h) return URL.createObjectURL(await h.blob()); } catch (e) {}
      const r = kind === "p" ? { b64: await poster(f.i), mime: "image/jpeg" } : await turn(() => api({ action: "portal_clip", vid: f.i, kind })), b = new Blob([bin(r.b64)], { type: r.mime });
      if (c) c.put(key, new Response(b, { headers: { "Content-Type": r.mime } })).catch(() => {});
      return URL.createObjectURL(b);
    })().catch(e => { delete memo[key]; throw e; }));
  }
  const look = src => new Promise(res => { const i = new Image(); i.crossOrigin = "anonymous"; const t = setTimeout(() => res(null), 12000);
    i.onerror = () => { clearTimeout(t); res(null); };
    i.onload = () => { clearTimeout(t); let l = 90, c = [14, 100, 190]; try { const k = document.createElement("canvas"); k.width = k.height = 24; const x = k.getContext("2d", { willReadFrequently: true }); x.drawImage(i, 0, 0, 24, 24); const d = x.getImageData(0, 0, 24, 24).data; let s = 0, w = 1e-6, R = 0, G = 0, B = 0; for (let q = 0; q < d.length; q += 4) { const y = d[q] * .3 + d[q + 1] * .59 + d[q + 2] * .11, z = (Math.max(d[q], d[q + 1], d[q + 2]) - Math.min(d[q], d[q + 1], d[q + 2])) * y + 1; s += y; w += z; R += d[q] * z; G += d[q + 1] * z; B += d[q + 2] * z; } l = s / 576; c = [R / w, G / w, B / w].map(v => Math.round(Math.min(255, v * 1.15 + 14))); } catch (e) {} res({ src, w: i.naturalWidth, h: i.naturalHeight, l, c }); }; i.src = src; });
  async function pic(f) {   // decides what the film shows: our cover, Drive's frame if it is not nearly black, or a drawn title card
    if (f.look && !f.late) return f.look;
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
  root.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="cnG" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#1FE6EA"/><stop offset=".55" stop-color="#0E94EA"/><stop offset="1" stop-color="#055EF6"/></linearGradient></defs></svg><div id="cnPage"><svg class="cn-orbit" id="cnOrbit" viewBox="0 0 100 100" aria-hidden="true"><circle class="trk" cx="50" cy="50" r="42"/><circle class="arc" cx="50" cy="50" r="42" pathLength="100"/></svg><header class="cn-top" id="cnTop"></header><div id="cnFilms"></div><section class="cn-sec cn-rate" id="cnRate" hidden></section><footer class="cn-foot" id="cnFoot" hidden>${wm}<nav><a href="https://myremotion.com" target="_blank" rel="noopener">myremotion.com</a><a href="https://instagram.com/remotion2025" target="_blank" rel="noopener">@remotion2025</a><a href="mailto:remotioncreative@gmail.com">remotioncreative@gmail.com</a></nav></footer></div><div class="cn-in" id="cnIn">${ring()}<div class="cn-with" id="cnWith" hidden></div></div>`;
  const t0 = Date.now(), least = again || calm ? 300 : 2500, inn = $("#cnIn"); setTimeout(() => inn.isConnected && !inn.classList.contains("open") && inn.classList.add("wait"), 1900);
  const lens = () => { if (!inn.isConnected) return; inn.classList.remove("wait"); inn.classList.add("open"); setTimeout(() => inn.remove(), calm ? 60 : 1300); };

  if (calm) $("#cnOrbit").remove(); else {
    const orb = $("#cnOrbit"), arc = $("#cnOrbit .arc"), mid = (v, a, b) => v < a ? a : v > b ? b : v; let last = -1, room = 1;
    const measure = () => { room = Math.max(1, document.documentElement.scrollHeight - innerHeight); last = -1; };
    addEventListener("resize", measure); new ResizeObserver(measure).observe($("#cnPage")); measure();
    (function frame() {
      const y = scrollY;
      if (y !== last) { last = y; const p = mid(y / room, 0, 1);
        arc.style.strokeDashoffset = (100 - p * 100).toFixed(2); arc.style.opacity = Math.min(.28, p * 14).toFixed(3);
        orb.style.transform = `translate3d(${(Math.sin(p * Math.PI * 3) * 30).toFixed(2)}vw,${(Math.cos(p * Math.PI * 2) * -7).toFixed(2)}vh,0) translate(-50%,-50%) rotate(${(p * 420 - 90).toFixed(1)}deg) scale(${(.86 + .3 * Math.sin(p * Math.PI)).toFixed(3)})`; }
      requestAnimationFrame(frame);
    })();
  }

  /* ---------- data ---------- */
  let D = null, FILMS = [], DOCS = [];
  function build(media) {
    const q = D.name, its = D.items || [], seen = {}; FILMS = []; DOCS = [];
    const order = its.slice().sort((a, b) => (+b.deliveredAt || 0) - (+a.deliveredAt || 0) || String(b.due || "").localeCompare(String(a.due || "")));
    order.forEach(p => { const list = (media && media[p.id]) || [], v = list.filter(x => x.k === "v"), tag = media && media._n && media._n[p.id], name = tag && tag.t || clean(p, q);   // the folder's own name on Drive comes first
      if (p.type === undefined) p.type = p.name || ""; p.name = tag && tag.p && tag.p !== name ? tag.p : p.type; if (media && media._l && media._l[p.id]) p.delivery = media._l[p.id]; p.label = name; p.films = []; p.docs = [];
      v.forEach(x => { if (seen[x.i]) return; seen[x.i] = 1; const raw = String(x.n).replace(/\.\w+$/, ""), t = /^\d{1,4}$/.test(raw.trim()) ? L("فيديو", "Video") + " " + raw.trim() : /[0-9a-f]{8}[-_][0-9a-f]{4}|^(hf|img|vid|dsc|mvi|pxl|gx|screen)[ _-]?\d{4,}|^\d{8,}/i.test(raw) ? name + (v.length > 1 ? " " + (v.indexOf(x) + 1) : "") : nice(x.n); const f = { ...x, pid: p.id, title: v.length === 1 && !latin(name) ? name : t || name, proj: v.length === 1 && !latin(name) ? (p.name || "") : name, date: p.deliveredAt || p.due, done: isDone(p) }; p.films.push(f); FILMS.push(f); });
      list.filter(x => x.k === "p" || x.k === "i").forEach(x => { if (!seen[x.i]) { seen[x.i] = 1; const d = { ...x, title: nice(x.n), proj: name, r: 16 / 9 }; p.docs.push(d); DOCS.push(d); } }); p.docs.sort((a, b) => (a.k === "p" ? 0 : 1) - (b.k === "p" ? 0 : 1)); });
  }
  const url = s => (String(s || "").match(/https?:\/\/\S+/) || [])[0];
  const dir = p => { const u = url(p.delivery); return u ? `<a class="cn-dir" href="${esc(u)}" target="_blank" rel="noopener" aria-label="${esc(L("ملفات Drive", "Drive folder") + " " + (p.label || ""))}">${I.dir}<bdi>${/\/folders\//.test(u) ? L("مجلد Drive", "Drive folder") : L("الملف على Drive", "File on Drive")}</bdi></a>` : ""; };
  const byNew = (a, b) => (+b.deliveredAt || 0) - (+a.deliveredAt || 0) || String(b.due || "").localeCompare(String(a.due || ""));
  const word = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : `${n} ${n < 11 ? few : many}`;
  const dial = (v, inner, all) => `<div class="cn-ring${all ? " all" : ""}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="t" cx="50" cy="50" r="40"/><circle class="f" cx="50" cy="50" r="40" data-v="${v}" style="stroke-dashoffset:${turned ? (251.3 * (1 - v / 100)).toFixed(1) : 251.3}"/></svg><b>${inner}</b></div>`;
  let turned = false; const turnDials = () => { turned = true; root.querySelectorAll(".cn-ring .f").forEach(c => { void c.getBoundingClientRect(); c.style.strokeDashoffset = 251.3 * (1 - c.dataset.v / 100); }); };

  /* ---------- page: where everything stands, then the films ---------- */
  let allRows = false;
  function page() {
    const its = D.items || [], open = its.filter(p => !isDone(p)).sort((a, b) => String(a.due || "9").localeCompare(String(b.due || "9"))), done = its.filter(isDone).sort(byNew), n = done.length, o1 = open.length;
    const vids = its.reduce((s, p) => s + Math.max(+p.qty || 0, p.films ? p.films.length : 0), 0), lat = latin(D.name);
    const sum = en ? [n && `${n} ${n === 1 ? "project" : "projects"} delivered`, o1 && `${o1} in progress`, vids && `${vids} ${vids === 1 ? "video" : "videos"} in total`].filter(Boolean).join(", ") + "." : [n && `سلّمنا لك ${word(n, "مشروعًا واحدًا", "مشروعين", "مشاريع", "مشروعًا")}`, o1 && `${n ? "ونعمل الآن" : "نعمل الآن"} على ${word(o1, "مشروع واحد", "مشروعين", "مشاريع", "مشروعًا")}`, vids && `بإجمالي ${word(vids, "فيديو واحد", "فيديوهين", "فيديوهات", "فيديو")}`].filter(Boolean).join("، ") + ".";
    const line = p => { const ok = isDone(p), v = ok ? 100 : Math.max(0, Math.min(100, +p.progress || 0)), st = stageOf(p.stage), f = p.films && p.films[0], k = p.films ? p.films.length : 0, tag = f ? "button" : "div";
      return `<${tag} ${f ? `type="button" data-film="${esc(f.i)}"` : ""} class="cn-row">${dial(v, ok ? ico('<path d="M5 12.5l4.6 4.6L19 7.6"/>') : v + "%")}<div class="x"><b class="n"><bdi>${esc(p.label || clean(p, D.name))}</bdi></b><span class="s"><bdi>${esc(p.name || "")}</bdi>${k ? ` · ${en ? `${k} ${k === 1 ? "video" : "videos"}` : word(k, "فيديو واحد", "فيديوهان", "فيديوهات", "فيديو")}` : ""}</span></div><div class="st"><b>${ok ? L("تم التسليم", "Delivered") : p.stage === "review" ? L("بانتظار ملاحظاتك", "Waiting for your notes") : esc(L(st.ar, st.en))}</b>${ok ? day(p.deliveredAt || p.due) : p.due ? `${L("التسليم", "Due")} ${day(p.due)}` : ""}</div></${tag}>`; };
    const cap = Math.max(0, 6 - o1), few = allRows || n <= cap + 2 ? done : done.slice(0, Math.max(4, cap));
    $("#cnTop").innerHTML = `<div class="cn-back${$("#cnTop .cn-back.on") ? " on" : ""}" id="cnAmb" style="${$("#cnAmb") ? esc($("#cnAmb").style.cssText) : ""}"></div><div class="cn-bar">${wm}<button class="lang-btn" type="button" data-cn="lang">${en ? "عربي" : "English"}</button></div>
      <div class="cn-mast"><div><div class="cn-hey">${L("أهلًا", "Welcome")}</div><h1 class="cn-h1${lat ? " lat" : ""}"><bdi>${esc(D.name)}</bdi></h1>${its.length ? `<p class="cn-sum">${sum}</p>` : `<p class="cn-sum">${L("ستظهر مشاريعك هنا فور أن نبدأ.", "Your projects will show here as soon as we start.")}</p>`}${url(D.drive) || asks() ? `<div class="cn-acts">${url(D.drive) ? `<a class="cn-all" href="${esc(url(D.drive))}" target="_blank" rel="noopener">${I.dir}<span>${L("كل ملفاتك على Drive", "All your files on Drive")}</span></a>` : ""}${asks() ? `<button type="button" class="cn-all cn-say" data-say><i aria-hidden="true">★</i><span>${L("قيّم شغلنا", "Rate our work")}</span></button>` : ""}</div>` : ""}</div>${its.length ? dial(100 * n / its.length, `${n}/${its.length}<small>${L("تم تسليمه", "delivered")}</small>`, true) : ""}</div>
      ${its.length ? `<div class="cn-board">${open.map(line).join("")}${few.map(line).join("")}</div>${few.length < n ? `<button type="button" class="cn-ghost cn-more" data-cn="rows">${L(`عرض كل المشاريع (${its.length})`, `Show all ${its.length} projects`)}</button>` : ""}` : ""}`;
  }
  // ----- the client's word: goes to the comments of myremotion.com and waits there for Remon's approval -----
  const SAY = "https://script.google.com/macros/s/AKfycbxZia6vmCkrg8fkcwE51wOxs_06viXFHP8Milz2wnlJDp_8Wk6qN7A9OtBt-F9cEQtVbQ/exec";
  function asks() { const d = (D.items || []).filter(isDone); return d.length > 0 && !(D.rated && !d.some(p => +p.deliveredAt > +D.rated)); }
  function rate() {
    const box = $("#cnRate"); if (!asks()) { box.hidden = true; return; } box.hidden = false;
    const nm = ["", L("ضعيف", "Poor"), L("مقبول", "Fair"), L("جيد", "Good"), L("جيد جدًا", "Very good"), L("ممتاز", "Excellent")];
    box.innerHTML = `<div class="cn-rb"><div><h2>${L("كيف كان العمل معنا؟", "How was working with us?")}</h2><p>${L("كلمة منك تفرق معنا كثيرًا، ولن تأخذ أكثر من دقيقة.", "A few words from you mean a lot, and take less than a minute.")}</p></div>
      <form class="cn-rf" novalidate><fieldset class="cn-st" aria-label="${L("التقييم", "Rating")}">${[5, 4, 3, 2, 1].map(n => `<input type="radio" name="stars" id="cnS${n}" value="${n}"><label for="cnS${n}" title="${nm[n]}"><span aria-hidden="true">★</span><span class="cn-hp">${nm[n]}</span></label>`).join("")}</fieldset>
      <label class="f">${L("تعليقك", "Your comment")}<textarea name="text" maxlength="900" dir="auto"></textarea></label><label class="f">${L("الاسم كما سيظهر", "Name, as it will appear")}<input class="t" name="name" maxlength="60" dir="auto" autocomplete="name" value="${esc(D.name)}"></label><label class="cn-hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
      <div class="cn-rs"><button type="submit">${L("إرسال", "Send")}</button><span role="status">${L("قد يظهر تعليقك واسمك على موقع Remotion.", "Your comment and name may appear on the Remotion website.")}</span></div></form></div>`;
    const f = box.querySelector("form"), st = f.querySelector("[role=status]"), b = f.querySelector("button"), send = (u, x) => fetch(u, { method: "POST", credentials: "omit", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(x) }).then(r => r.json());
    const hint = st.textContent; f.addEventListener("input", () => { if (st.className) { st.className = ""; st.textContent = hint; } });
    f.addEventListener("submit", async e => { e.preventDefault(); const v = new FormData(f), text = String(v.get("text")).trim(), stars = +v.get("stars") || 0, name = String(v.get("name")).trim();
      if (text.length < 4) { st.className = "bad"; st.textContent = L("اكتب كلمة قصيرة أولًا.", "Please write a few words first."); f.elements.text.focus(); return; }
      b.disabled = true; st.className = ""; st.textContent = L("جارٍ الإرسال…", "Sending…");
      try { const r = await send(SAY, { action: "add", name: name.length > 1 ? name : "Unknown", text, stars, website: v.get("website") }); if (!r.ok) throw 0; }
      catch (x) { b.disabled = false; st.className = "bad"; st.textContent = L("لم يتم الإرسال. تأكد من الاتصال وحاول مرة أخرى.", "It did not send. Check your connection and try again."); return; }
      D.rated = Date.now(); send(o.API, { action: "portal_review", token: o.token, stars, text: text.slice(0, 200) }).catch(() => {});
      box.querySelector(".cn-rb").innerHTML = `<div class="cn-ty" role="status" tabindex="-1">${stars ? `<b aria-label="${stars} / 5">${"★".repeat(stars)}</b>` : ""}<h2>${L("شكرًا لك!", "Thank you!")}</h2><p>${L("وصلنا تعليقك. سعدنا بالعمل معك.", "Your comment reached us. It was a pleasure working with you.")}</p></div>`; box.querySelector(".cn-ty").focus({ preventScroll: true }); root.querySelectorAll("[data-say]").forEach(x => x.remove()); });
  }
  const say = () => { const b = $("#cnRate"); if (!b.hidden) b.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" }); };
  root.addEventListener("click", e => { if (e.target.closest("[data-say]")) say(); });
  const tile = (f, p, g) => { const fresh = p.deliveredAt && Date.now() - p.deliveredAt < 6048e5 && isDone(p), A = f.link ? `a href="${esc(f.link)}" target="_blank" rel="noopener"` : `button type="button" data-film="${esc(f.i)}"`;
    return `<div class="cn-t${(f.r || .56) > 1.1 ? " w" : ""}" style="--r:${(f.r || .5625).toFixed(4)};--c:${f.col || "14,110,220"}"><${A} class="cn-f" aria-label="${esc((f.link ? L("افتح", "Open") : L("شاهد", "Watch")) + " " + f.title)}"><div class="cn-pic">${face(f)}</div>${f.link ? "" : GO}${fresh ? `<span class="cn-new">${L("جديد", "New")}</span>` : p.stage === "review" ? `<span class="cn-new">${L("بانتظار ملاحظاتك", "Your notes")}</span>` : ""}${f.d ? `<span class="cn-tag">${mmss(f.d)}</span>` : ""}</${f.link ? "a" : "button"}>
      <div class="cn-cap"><div>${g && f.title === (p.label || "") ? (f.link || f.x ? "" : `<a class="cn-dl" href="${down(f)}" target="_blank" rel="noopener">${I.down}${L("تحميل", "Download")}</a>`) : `<b><bdi>${esc(f.title)}</bdi></b>`}${g ? "" : `<span><bdi>${esc(f.proj)}</bdi></span>${p.deliveredAt ? `<span>${day(p.deliveredAt)}</span>` : ""}`}</div>${f.link || f.x || g && f.title === (p.label || "") ? "" : `<a class="cn-dn" href="${down(f)}" target="_blank" rel="noopener" title="${L("تحميل", "Download")}" aria-label="${esc(L("تحميل", "Download") + " " + f.title)}">${I.down}</a>`}</div></div>`; };
  const GO = `<svg class="cn-go" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45"/><g transform="translate(27 26) scale(2)" color="#fff">${P}</g></svg>`, down = f => "https://drive.google.com/uc?export=download&id=" + encodeURIComponent(f.i);
  const wide = {}; let ensure = async () => {};
  function films(loading) {
    const its = (D.items || []).slice().sort(byNew), one = [], sets = []; its.forEach(p => { if (p.films && p.films.length > 4) sets.push(p); else if (p.films && p.films.length || p.docs && p.docs.length) one.push(p); else if (url(p.delivery) && !loading) one.push({ ...p, films: [{ i: p.id, link: url(p.delivery), title: p.label || clean(p, D.name), proj: p.name || "", r: .8 }] }); });
    const group = p => { const n = p.films.length, ok = isDone(p); return `<article class="cn-g${n > 1 ? " many" : " one"}" style="--m:${n};--n:${p.films.reduce((s, f) => s + (f.r || .5625) / .5625, 0).toFixed(3)};--cols:${p.films.map(f => `minmax(0,${((f.r || .5625) * 10).toFixed(2)}fr)`).join(" ")}"><header class="cn-gh"><h3><bdi>${esc(p.label || clean(p, D.name))}</bdi></h3><p>${p.name ? `<bdi title="${esc(p.name)}">${esc(p.name)}</bdi>` : ""}${ok && p.deliveredAt ? day(p.deliveredAt) : p.stage === "review" ? L("بانتظار ملاحظاتك", "Waiting for your notes") : "&nbsp;"}</p>${dir(p) || `<span class="cn-dir">&nbsp;</span>`}</header><div class="cn-gi">${p.films.map(f => tile(f, p, true)).join("")}</div></article>`; };
    const paper = x => `<div class="cn-doc" style="--r:${x.r.toFixed(4)}"><a class="p" href="https://drive.google.com/file/d/${esc(x.i)}/view" target="_blank" rel="noopener" aria-label="${esc(L("افتح", "Open") + " " + x.title)}">${x.src ? `<img src="${esc(x.src)}" alt="" decoding="async">` : card(x)}</a><div class="cn-cap"><div><b><bdi>${esc(x.title)}</bdi></b><span>${x.k === "p" ? L("ملف PDF", "PDF") : L("صورة", "Image")}</span></div>${x.x ? "" : `<a class="cn-dn" href="${down(x)}" target="_blank" rel="noopener" title="${L("تحميل", "Download")}" aria-label="${esc(L("تحميل", "Download") + " " + x.title)}">${I.down}</a>`}</div></div>`;
    const papers = p => p.docs && p.docs.length ? `<div class="cn-docs">${p.docs.slice(0, 6).map(paper).join("")}${p.docs.length > 6 && url(p.delivery) ? `<a class="cn-dir" href="${esc(url(p.delivery))}" target="_blank" rel="noopener">${I.dir}<bdi>${L(`و${p.docs.length - 6} ملفات أخرى على Drive`, `${p.docs.length - 6} more on Drive`)}</bdi></a>` : ""}</div>` : "";
    // a client who has storyboards and files: every project is a full part of its own, with its films and its files side by side
    const part = p => { const ok = isDone(p); return `<article class="cn-pj"><header class="cn-gh"><h3><bdi>${esc(p.label || clean(p, D.name))}</bdi></h3><p>${p.name ? `<bdi>${esc(p.name)}</bdi>` : ""}${ok && p.deliveredAt ? day(p.deliveredAt) : p.stage === "review" ? L("بانتظار ملاحظاتك", "Waiting for your notes") : ""}</p>${dir(p)}</header><div class="cn-pb">${p.films.length ? `<div class="cn-pf${p.films.length === 1 ? " solo" : ""}">${p.films.map(f => tile(f, p, true)).join("")}</div>` : ""}${papers(p)}</div></article>`; };
    const parts = one.some(p => p.docs && p.docs.length);
    const flat = p => p.films.every(f => (f.r || .56) > 1.1), tall = one.filter(p => !flat(p)), land = one.filter(flat), bands = [tall.length && `<div class="cn-groups">${tall.map(group).join("")}</div>`, land.length && `<div class="cn-groups land">${land.map(group).join("")}</div>`].filter(Boolean); if (land.length && tall.length && byNew(land[0], tall[0]) < 0) bands.reverse();
    $("#cnFilms").innerHTML = `${one.length ? `<section class="cn-sec"><h2 class="cn-h2">${parts ? L("مشاريعك", "Your projects") : L("الفيديوهات", "Your films")}</h2>${parts ? one.map(part).join("") : bands.join("")}</section>` : loading ? `<section class="cn-sec"><h2 class="cn-h2">${L("الفيديوهات", "Your films")}</h2><p class="cn-empty">${L("نجهّز أفلامك للعرض…", "Getting your films ready…")}</p></section>` : ""}
      ${sets.map(p => { const n = p.films.length, few = wide[p.id] ? p.films : p.films.slice(0, 12); return `<section class="cn-sec"><div class="cn-sech"><h2 class="cn-h2"><bdi>${esc(p.label)}</bdi></h2><p><bdi>${esc(p.name || "")}</bdi> · ${en ? `${n} videos` : word(n, "", "", "فيديوهات", "فيديو")}${isDone(p) && p.deliveredAt ? ` · ${day(p.deliveredAt)}` : ""}</p>${dir(p)}</div><div class="cn-set${flat(p) ? " land" : ""}">${few.map(f => tile(f, p, true)).join("")}</div>${few.length < n ? `<button type="button" class="cn-ghost cn-more" data-set="${esc(p.id)}">${L(`عرض كل الفيديوهات (${n})`, `Show all ${n} videos`)}</button>` : ""}${papers(p)}</section>`; }).join("")}`;
    fit(); motion(); const a = its.flatMap(p => p.films || []).find(f => f.look && f.look.src), b = $("#cnAmb"); if (a && b) { b.style.backgroundImage = `url('${a.look.small || a.look.src}')`; b.classList.add("on"); }
  }
  const dl = f => f.x ? `<span class="cn-js">${L("للمشاهدة فقط الآن", "View only for now")}</span>` : `<a class="cn-ghost" href="${down(f)}" target="_blank" rel="noopener" aria-label="${L("تحميل", "Download")}">${I.down}<span>${L("تحميل", "Download")}</span></a>`;
  // lays the moving preview over the still
  async function moving(f, box) { if (!f.c || calm || !box) return null; let v = box.querySelector("video"); if (!v) { let s; try { s = await saved(f, "c"); } catch (e) { return null; } v = box.querySelector("video"); if (!v) { v = document.createElement("video"); v.muted = v.loop = v.playsInline = true; v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.src = s; v.onplaying = () => v.classList.add("on"); box.appendChild(v); } } v.play().catch(() => {}); return v; }
  function motion() {   // mouse: plays under the pointer · phone: plays the film in the middle of the screen
    const tiles = [...root.querySelectorAll(".cn-f[data-film]")], F = t => FILMS.find(f => f.i === t.dataset.film), stop = t => { const v = t.querySelector("video"); if (v) { v.pause(); v.classList.remove("on"); } };
    if (!touch) { tiles.forEach(t => { let on = 0; t.addEventListener("pointerenter", () => { on = 1; setTimeout(async () => { if (!on) return; await moving(F(t), t.querySelector(".cn-pic")); if (!on) stop(t); }, 130); }); t.addEventListener("pointerleave", () => { on = 0; stop(t); }); }); return; }
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? moving(F(e.target), e.target.querySelector(".cn-pic")) : stop(e.target)), { rootMargin: "-32% 0px -32% 0px", threshold: .01 }); tiles.forEach(t => io.observe(t));
  }

  // if a slightly smaller picture puts every project on one line, use it; otherwise keep the comfortable size
  function fit() { root.querySelectorAll(".cn-groups:not(.land)").forEach(g => { g.style.removeProperty("--fw"); g.style.removeProperty("column-gap"); if (innerWidth <= 760) return; const sum = v => [...g.children].reduce((a, x) => a + +x.style.getPropertyValue(v), 0), n = g.children, k = sum("--n"), m = sum("--m"), gap = Math.min(parseFloat(getComputedStyle(g).columnGap), 60), w = (g.clientWidth - (n.length - 1) * gap - (m - n.length) * 18) / k - .5; if (w >= 205) { g.style.setProperty("--fw", Math.min(w, 300) + "px"); g.style.columnGap = gap + "px"; } }); }
  addEventListener("resize", fit);

  /* ---------- player ---------- */
  let PL = null, cur = null, back = null;
  function play(id, silent) {
    const f = FILMS.find(x => x.i === id); if (!f) return; const p = D.items.find(x => x.id === f.pid), list = p && p.films.length > 1 ? p.films : singles(f); cur = f;
    if (!PL) { PL = document.createElement("div"); PL.className = "cn-pl"; PL.setAttribute("role", "dialog"); PL.setAttribute("aria-modal", "true"); root.appendChild(PL); }
    const was = PL.classList.contains("on"), look = f.look || {}; if (!was) back = document.activeElement;
    PL.style.setProperty("--c", f.col || "14,110,220"); PL.setAttribute("aria-label", f.title);
    PL.innerHTML = `<div class="cn-back" ${look.src ? `style="background-image:url('${look.small || look.src}')"` : ""}></div>
      <div class="cn-ptop"><div><b><bdi>${esc(f.title)}</bdi></b><span><bdi>${esc(f.proj)}</bdi>${f.date && f.done ? ` · ${day(f.date)}` : ""}</span></div><button type="button" class="cn-x" data-cn="close" aria-label="${L("إغلاق", "Close")}">${I.x}</button></div>
      <div class="cn-stage"><div class="cn-scr" style="--r:${(f.r || 16 / 9).toFixed(4)}"><iframe src="https://drive.google.com/file/d/${encodeURIComponent(f.i)}/preview" allow="autoplay; fullscreen; encrypted-media" allowfullscreen title="${esc(f.title)}"></iframe><div class="cn-wait" ${look.src ? `style="background-image:linear-gradient(rgba(0,0,0,.12),rgba(0,0,0,.12)),url('${look.src}')"` : ""}><svg class="sp" style="grid-area:1/1" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="url(#cnG)" stroke-width="9" stroke-dasharray="170 90" stroke-linecap="round"/></svg>${GO.replace('class="cn-go"', 'class="cn-go" style="position:static;grid-area:1/1;margin:0"')}</div></div></div>
      <div class="cn-pbot"><div class="cn-rail">${list.length > 1 ? list.map((x, k) => `<button type="button" data-film="${esc(x.i)}" class="${x === f ? "on" : ""}" style="--r:${(x.r || 1).toFixed(3)};${x.look && x.look.src ? `background-image:url('${x.look.small || x.look.src}')` : ""}" aria-label="${esc(x.title)}">${x.look && x.look.src ? "" : k + 1}</button>`).join("") : ""}</div>${dl(f)}</div>`;
    const w = PL.querySelector(".cn-wait"), fr = PL.querySelector("iframe"), off = () => w.classList.add("off"); let ready = false;
    const set = () => { if (ready) return; ready = true; setTimeout(() => { if (touch || !look.src) return off(); w.classList.add("ready"); const t = setInterval(() => { if (!w.isConnected) return clearInterval(t); if (document.activeElement === fr) { clearInterval(t); setTimeout(off, 250); } }, 150); }, touch ? 1500 : 700); }; fr.addEventListener("load", set); setTimeout(set, 7000);
    const on = PL.querySelector(".cn-rail .on"); if (on) on.scrollIntoView({ block: "nearest", inline: "center" });
    void PL.offsetWidth; PL.classList.add("on"); document.documentElement.style.overflow = "hidden"; if (!was) { history.pushState({ cn: 1 }, ""); PL.querySelector(".cn-x").focus({ preventScroll: true }); }
  }
  const singles = f => FILMS.length > 1 ? FILMS.filter(x => { const p = D.items.find(y => y.id === x.pid); return x === f || p.films.length <= 4; }) : [f];
  function shut(fromPop) { if (!PL || !PL.classList.contains("on")) return; PL.classList.remove("on"); document.documentElement.style.overflow = ""; setTimeout(() => { if (!PL.classList.contains("on")) PL.innerHTML = ""; }, 460); if (!fromPop && history.state && history.state.cn) history.back(); if (back && back.isConnected) back.focus({ preventScroll: true }); }
  addEventListener("popstate", () => shut(true));
  addEventListener("keydown", e => { if (!PL || !PL.classList.contains("on")) return; if (e.key === "Escape") shut(); const b = [...PL.querySelectorAll(".cn-rail button")], k = b.findIndex(x => x.classList.contains("on")), d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0, n = d && b[k + (en ? d : -d)]; if (n) play(n.dataset.film); if (e.key === "Tab") { const q = [...PL.querySelectorAll("button,a,iframe")]; if (e.shiftKey && document.activeElement === q[0]) { e.preventDefault(); q[q.length - 1].focus(); } } });

  root.addEventListener("click", e => { const b = e.target.closest("[data-film],[data-set],[data-cn]"); if (!b) return; if (b.dataset.film) play(b.dataset.film); else if (b.dataset.set) { b.disabled = true; b.textContent = L("لحظة…", "One moment…"); const id = b.dataset.set, p = D.items.find(x => String(x.id) === id); ensure(p.films).then(() => { const y = scrollY; wide[id] = 1; films(); scrollTo(0, y); }); } else if (b.dataset.cn === "rows") { allRows = true; page(); } else if (b.dataset.cn === "close") shut(); else if (b.dataset.cn === "lang") o.setLang(en ? "ar" : "en"); });

  /* ---------- run ---------- */
  (async () => {
    const key = "rm_pm_" + o.token, old = ls(key); let shown = null;
    const take = r => { const m = { ...r.media, _n: r.names || {}, _l: r.links || {} }; ls(key, m); return m; }; let age = 0, seenAt = Date.now();
    const media = api({ action: "portal_media" }).then(r => { age = +r.age || 0; return take(r); }).catch(e => { console.log("media", e); return null; });
    try { D = (await api({ action: "portal" })).portal; } catch (e) { inn.remove(); root.querySelector("#cnPage").innerHTML = `<div class="pt-err">${/NOT_FOUND/.test(String(e && e.message)) ? L("هذا الرابط غير فعّال — اطلب رابطًا جديدًا.", "This link is no longer active — ask for a new one.") : L("تعذّر الاتصال الآن — حاول تحديث الصفحة.", "Couldn't connect — please refresh.")}</div>`; return; }
    document.title = D.name + " × Remotion"; $("#cnFoot").hidden = false; rate(); if (url(D.drive)) $("#cnFoot nav").insertAdjacentHTML("beforeend", `<a href="${esc(url(D.drive))}" target="_blank" rel="noopener"><bdi>${L("كل الملفات على Drive", "All files on Drive")}</bdi></a>`); const w = $("#cnWith"); if (w && !again) { w.innerHTML = `<bdi>${esc(D.name)}</bdi><span>×</span><b style="font-weight:600">Remotion</b>`; w.hidden = false; }
    const settle = f => { if (!f.look) { f.late = true; f.look = { src: "", c: [14, 100, 190] }; f.r = f.w && f.h ? f.w / f.h : 9 / 16; f.col = "14,110,220"; } };
    ensure = async list => { const jobs = list.filter(f => !f.look).map(f => { const j = pic(f).catch(() => 0); f.job = j; return j; }); await Promise.race([Promise.all(jobs), sleep(6000)]); list.forEach(f => { if (f.look) return; settle(f); const keep = f.look; f.job.then(() => { if (f.look === keep) return; let t = 0; clearTimeout(ensure.t); ensure.t = setTimeout(() => { if (!(PL && PL.classList.contains("on"))) { t = scrollY; films(); scrollTo(0, t); } }, 400); }); }); };
    const draw = async m => { build(m); page(); await Promise.race([Promise.all(DOCS.map(async x => { const v = await look("https://lh3.googleusercontent.com/d/" + x.i + "=w1000"); if (v) { x.src = v.src; x.r = Math.min(2.4, Math.max(.6, v.w / v.h)); } })), sleep(6000)]); await ensure(D.items.flatMap(p => (p.films || []).length > 4 ? p.films.slice(0, 12) : p.films || [])); films(); shown = JSON.stringify(m); };
    build(old); page(); films(true); const first = old ? draw(old) : null; await sleep(Math.max(0, least - (Date.now() - t0))); lens(); turnDials(); await first;
    const now = await media; if (now && JSON.stringify(now) !== shown) { while (PL && PL.classList.contains("on")) await sleep(500); const y = scrollY; await draw(now); scrollTo(0, y); } else if (!now && !old) films();
    // Drive may have changed since that list was made: look again quietly, and when the client comes back to the page
    const fresh = async () => { seenAt = Date.now(); let m = null; try { m = take(await api({ action: "portal_media", fresh: 1 })); } catch (e) { console.log("fresh", e); } if (!m || JSON.stringify(m) === shown) return; while (PL && PL.classList.contains("on")) await sleep(500); const y = scrollY; await draw(m); scrollTo(0, y); };
    if (now && age > 9e4) fresh(); addEventListener("visibilitychange", () => { if (!document.hidden && Date.now() - seenAt > 12e4) fresh(); });
    if (o.rate) { say(); setTimeout(say, 900); }   // opened from "ask for a rating"
  })();
};
window.RmPortal = { start };
})();
