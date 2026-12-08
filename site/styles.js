// Site stylesheet → output/assets/site.css. Mobile first, dark, cyan accent.
export const CSS = String.raw`
:root{
  --bg:#060809;--bg2:#0b0f11;--card:#101518;--card2:#151b1f;--line:rgba(255,255,255,.09);--line2:rgba(255,255,255,.16);
  --text:#f3f6f7;--muted:#a5b0b5;--dim:#76838a;--cy:#5cd9db;--cy2:#2fc3c6;--cy-ink:#031516;--glow:rgba(92,217,219,.35);
  --r:18px;--max:1180px;--hdr:64px;--sbar:76px;
  --hf:"Bebas Neue",Impact,"Arial Narrow",sans-serif;--bf:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
}
*,*::before,*::after{box-sizing:border-box}
[hidden]{display:none!important}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth;scroll-padding-top:calc(var(--hdr) + 12px)}
body{margin:0;background:var(--bg);color:var(--text);font:400 17px/1.55 var(--bf);-webkit-font-smoothing:antialiased;padding-bottom:var(--sbar)}
img,video,iframe{display:block;max-width:100%}
img{height:auto}
a{color:var(--cy);text-decoration:none}
a:hover{text-decoration:underline}
h1,h2,h3{margin:0;font-weight:400;line-height:1}
h2{font:400 clamp(2.4rem,7vw,4.2rem)/.95 var(--hf);letter-spacing:.01em}
h3{font:600 1.1rem/1.3 var(--bf)}
p{margin:0 0 .8em}
ul,ol{margin:0;padding:0;list-style:none}
.wrap{width:100%;max-width:var(--max);margin:0 auto;padding:0 20px}
.skip{position:absolute;left:-999px;top:8px;background:var(--cy);color:var(--cy-ink);padding:10px 14px;border-radius:8px;z-index:100}
.skip:focus{left:8px}
.i{width:20px;height:20px;flex:none}
.muted{color:var(--muted)}.small{font-size:.9rem}.center{text-align:center}
.cy{color:var(--cy)}
:focus-visible{outline:3px solid var(--cy);outline-offset:3px;border-radius:6px}

/* buttons */
.btn{--h:54px;display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:var(--h);padding:0 24px;border-radius:999px;font:600 1rem/1 var(--bf);letter-spacing:.01em;border:1.5px solid transparent;cursor:pointer;position:relative;overflow:hidden;transition:transform .2s,box-shadow .2s,background .2s,border-color .2s;text-decoration:none!important;white-space:nowrap}
.btn:active{transform:scale(.97)}
.btn-p{background:var(--cy);color:var(--cy-ink);box-shadow:0 10px 30px -10px var(--glow)}
.btn-p::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.55) 50%,transparent 70%);transform:translateX(-120%);transition:transform .7s}
.btn-p:hover{box-shadow:0 14px 40px -10px var(--glow)}
.btn-p:hover::after{transform:translateX(120%)}
.btn-o{background:rgba(255,255,255,.04);color:var(--text);border-color:var(--line2)}
.btn-o:hover{border-color:var(--cy);color:var(--cy)}
.btn-s{--h:48px;padding:0 18px;font-size:.95rem}
.btn-w{width:100%}
.ctas{display:flex;flex-wrap:wrap;gap:12px}
.ctas .btn{flex:1 1 160px}
.ctas-s .btn{--h:48px;flex:1 1 110px;padding:0 14px}

/* header */
.hdr{position:fixed;inset:0 0 auto;z-index:50;height:var(--hdr);transition:background .3s,border-color .3s;border-bottom:1px solid transparent}
.hdr.solid,.inner .hdr{background:rgba(6,8,9,.86);backdrop-filter:saturate(1.4) blur(14px);-webkit-backdrop-filter:saturate(1.4) blur(14px);border-color:var(--line)}
.hdr-in{height:100%;display:flex;align-items:center;gap:20px}
.logo img{height:40px;width:auto}
.nav{display:none}
.hdr-ctas{display:none;margin-left:auto;gap:10px}
.menu-b{margin-left:auto;width:48px;height:48px;display:grid;place-items:center;background:transparent;border:1px solid var(--line2);border-radius:12px;color:var(--text);cursor:pointer}
.drawer{position:fixed;inset:var(--hdr) 0 auto;background:rgba(6,8,9,.98);border-bottom:1px solid var(--line);padding:12px 20px 20px;max-height:calc(100svh - var(--hdr) - var(--sbar));overflow:auto}
.drawer nav{display:grid;grid-template-columns:1fr 1fr;gap:4px}
.drawer nav a{display:flex;align-items:center;min-height:48px;padding:0 12px;border-radius:10px;color:var(--text);font-weight:500}
.drawer nav a:hover,.drawer nav a[aria-current]{background:var(--card);text-decoration:none;color:var(--cy)}
.drawer-ctas{display:flex;gap:10px;margin-top:12px}.drawer-ctas .btn{flex:1;--h:48px}
@media(min-width:1240px){
  .nav{display:flex;gap:2px;margin-left:12px}
  .nav a{color:var(--muted);font-size:.93rem;font-weight:500;padding:10px 10px;border-radius:8px}
  .nav a:hover,.nav a[aria-current]{color:var(--text);text-decoration:none}
  .nav a[aria-current]{color:var(--cy)}
  .hdr-ctas{display:flex}
  .menu-b,.drawer{display:none!important}
}

/* hero */
.hero{position:relative;min-height:calc(100svh - var(--sbar));display:flex;align-items:flex-end;padding:calc(var(--hdr) + 40px) 0 44px;overflow:hidden;isolation:isolate}
.inner .hero{min-height:min(78svh,680px)}
.hero-media{position:absolute;inset:0;z-index:-1;background:#000}
.hero-img,.bgv-hero{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hero-img{animation:kb 18s ease-out both}
@keyframes kb{from{transform:scale(1.08)}to{transform:scale(1)}}
.bgv{opacity:0;transition:opacity 1.2s ease}
.bgv.on{opacity:1}
.hero-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,8,9,.55) 0%,rgba(6,8,9,.15) 35%,rgba(6,8,9,.7) 72%,var(--bg) 100%)}
.hero-sweep{position:absolute;inset:0;background:linear-gradient(105deg,transparent 40%,rgba(92,217,219,.10) 50%,transparent 60%);background-size:250% 100%;animation:sweep 7s ease-in-out 1.2s infinite;mix-blend-mode:screen}
@keyframes sweep{0%{background-position:120% 0}60%,100%{background-position:-60% 0}}
.hero-in{position:relative}
.hero h1{display:flex;flex-direction:column;gap:14px;margin-bottom:14px}
.kicker{display:inline-flex;align-items:center;gap:10px;font:600 .8rem/1 var(--bf);letter-spacing:.18em;text-transform:uppercase;color:var(--cy)}
.kicker::before{content:"";width:28px;height:2px;background:var(--cy)}
.h1-main{font:400 clamp(3.1rem,13vw,7.4rem)/.9 var(--hf);letter-spacing:.005em;text-wrap:balance;max-width:14ch}
.inner .h1-main{font-size:clamp(2.8rem,10vw,5.6rem);max-width:16ch}
.h1-main em{font-style:normal;color:var(--cy)}
.nw{white-space:nowrap}
.lead{font-size:clamp(1.05rem,3.6vw,1.3rem);color:#dfe7ea;max-width:34ch;margin-bottom:26px}
.hero .ctas{max-width:460px}
.hero .reveal-h{opacity:0;transform:translateY(18px);animation:up .8s cubic-bezier(.2,.7,.2,1) forwards}
.hero-in>.kicker{margin-bottom:14px}
.hero-in>.kicker,.hero h1,.hero .lead,.hero .ctas{animation:up .8s cubic-bezier(.2,.7,.2,1) both}
.hero .lead{animation-delay:.12s}.hero .ctas{animation-delay:.24s}
@keyframes up{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}

/* sections */
.sec{position:relative;padding:72px 0;overflow:hidden}
.sec>.bgv{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0;pointer-events:none}
.sec>.bgv.on{opacity:.28}
.sec>.wrap{position:relative;z-index:1}
.sh{margin-bottom:32px;max-width:720px}
.eyebrow{font:600 .78rem/1 var(--bf);letter-spacing:.2em;text-transform:uppercase;color:var(--cy);margin-bottom:14px}
.sub{color:var(--muted);margin:12px 0 0;font-size:1.05rem}
.sec-cards,.sec-prices,.sec-faq,.sec-book{background:var(--bg2)}
.reveal{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1)}
.reveal.in{opacity:1;transform:none}
@media(min-width:900px){.sec{padding:110px 0}.sh{margin-bottom:44px}}

/* benefits */
.bens{display:grid;gap:14px}
.ben{display:flex;gap:16px;align-items:flex-start;background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:20px}
.ben-i{width:44px;height:44px;padding:10px;border-radius:12px;background:rgba(92,217,219,.1);color:var(--cy)}
.ben h3{margin:2px 0 4px}.ben p{margin:0;color:var(--muted)}
@media(min-width:900px){.bens{grid-template-columns:repeat(3,1fr)}.ben{flex-direction:column}}

/* service cards */
.scards{display:grid;gap:16px}
.scard{display:block;background:var(--card);border:1px solid var(--line);border-radius:var(--r);overflow:hidden;color:var(--text);transition:transform .3s,border-color .3s}
.scard:hover{transform:translateY(-4px);border-color:var(--cy);text-decoration:none}
.scard-img{position:relative;aspect-ratio:4/3;overflow:hidden;background:#000}
.scard-img,.work{position:relative}
.cover-v{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.cover-v.on{opacity:1}
.scard-img img{width:100%;height:100%;object-fit:cover;transition:transform .8s}
.scard:hover .scard-img img{transform:scale(1.05)}
.scard-b{padding:20px}
.scard h3{font:400 2rem/1 var(--hf);letter-spacing:.01em;margin-bottom:6px}
.scard p{color:var(--muted);margin:0 0 14px}
.scard-f{display:flex;justify-content:space-between;align-items:center}
.from{color:var(--muted);font-size:.95rem}.from b{color:var(--cy);font-size:1.25rem}
.go{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:rgba(92,217,219,.12);color:var(--cy)}
@media(min-width:900px){.scards{grid-template-columns:repeat(3,1fr)}}

/* before/after + works */
.bas{display:grid;gap:20px}
.ba{margin:0}
.ba-frame{position:relative;border-radius:var(--r);overflow:hidden;aspect-ratio:4/3}
.ba-frame img{width:100%;height:100%;object-fit:cover}
.ba-before{position:absolute;inset:0;clip-path:inset(0 calc(100% - var(--pos)) 0 0)}
.ba-before img{width:100%;height:100%;object-fit:cover}
.ba-frame::after{content:"";position:absolute;top:0;bottom:0;left:var(--pos);width:3px;margin-left:-1.5px;background:var(--cy);box-shadow:0 0 18px var(--glow);pointer-events:none}
.ba-range{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;margin:0}
.ba-tag{position:absolute;top:12px;padding:6px 10px;border-radius:999px;background:rgba(0,0,0,.6);font-size:.75rem;font-weight:600;letter-spacing:.1em;text-transform:uppercase}
.ba-tag-b{left:12px}.ba-tag-a{right:12px;color:var(--cy)}
.ba figcaption{color:var(--muted);font-size:.9rem;margin-top:8px}
.works{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:8px;margin:0 -20px;padding-left:20px;padding-right:20px;scrollbar-width:none}
.works::-webkit-scrollbar{display:none}
.work{flex:0 0 72%;scroll-snap-align:start;border-radius:var(--r);overflow:hidden;aspect-ratio:4/5;background:var(--card)}
.work img{width:100%;height:100%;object-fit:cover}
@media(min-width:900px){.work{flex-basis:calc(25% - 11px)}.bas{grid-template-columns:repeat(2,1fr)}}

/* price cards */
.pcs{display:grid;gap:14px;max-width:820px}
.pc{background:var(--card);border:1px solid var(--line);border-radius:var(--r);overflow:hidden;transition:border-color .3s}
.pc[open]{border-color:rgba(92,217,219,.45)}
.pc summary{display:flex;align-items:center;gap:14px;padding:20px;cursor:pointer;list-style:none;min-height:72px}
.pc summary::-webkit-details-marker{display:none}
.pc-t{flex:1;min-width:0}.pc-t h3{font:400 1.7rem/1 var(--hf);letter-spacing:.01em;margin-bottom:4px}.pc-t p{margin:0;color:var(--muted);font-size:.93rem}
.pc-from{text-align:right}.pc-from small{display:block;color:var(--dim);font-size:.75rem;text-transform:uppercase;letter-spacing:.12em}.pc-from b{font:400 2rem/1 var(--hf);color:var(--cy)}.pc-from b small{display:inline;font:600 .85rem var(--bf);color:var(--muted);letter-spacing:0;text-transform:none}
.pc-chev{transition:transform .3s;color:var(--muted)}
.pc[open] .pc-chev{transform:rotate(180deg)}
.pc-b{padding:0 20px 22px}
.badge{display:inline-block;vertical-align:middle;font:700 .62rem/1 var(--bf);letter-spacing:.14em;text-transform:uppercase;padding:5px 8px;border-radius:999px;background:var(--cy);color:var(--cy-ink);margin-left:6px}
.pt{width:100%;border-collapse:collapse;margin:4px 0 16px;font-size:.98rem}
.pt th,.pt td{padding:12px 0;border-bottom:1px solid var(--line);text-align:left;font-weight:500}
.pt td{text-align:right;font-weight:700;color:var(--text)}
.pt-grid th[scope=col]{text-align:right;color:var(--muted);font-size:.82rem;font-weight:600}
.pt-grid th[scope=row]{font-size:.9rem}
.pt-grid td{padding-left:10px;font-size:.93rem;font-variant-numeric:tabular-nums}
@media(max-width:420px){.pt-grid{font-size:.86rem}.pt-grid td{font-size:.86rem;padding-left:6px}.pt-grid th[scope=row]{font-size:.82rem}}
.pt-extra{font-size:.92rem}.pt-extra td{font-weight:600;color:var(--muted)}
.pc-note{color:var(--muted);font-size:.93rem}
.pc-ctas{display:flex;flex-wrap:wrap;gap:10px}
.incl{display:grid;gap:8px;margin:0 0 18px}
.incl li{display:flex;gap:10px;align-items:flex-start}
.incl .i{color:var(--cy);margin-top:3px;width:18px;height:18px}
.incl-row{margin-top:14px}

/* steps */
.sec-steps{background:linear-gradient(180deg,var(--bg) 0%,#071012 100%)}
.steps{display:grid;gap:14px;counter-reset:s}
.step{position:relative;background:rgba(16,21,24,.82);border:1px solid var(--line);border-radius:var(--r);padding:22px 22px 22px 22px;backdrop-filter:blur(6px)}
.step-n{position:absolute;right:18px;top:10px;font:400 3.6rem/1 var(--hf);color:rgba(92,217,219,.18)}
.step-i{width:44px;height:44px;padding:10px;border-radius:12px;background:var(--cy);color:var(--cy-ink);margin-bottom:14px}
.step h3{font:400 1.9rem/1 var(--hf);letter-spacing:.01em;margin-bottom:6px}.step p{margin:0;color:var(--muted)}
@media(min-width:900px){.steps{grid-template-columns:repeat(3,1fr)}}

/* reviews */
.rvs{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -20px 24px;padding:0 20px 8px;scrollbar-width:none}
.rvs::-webkit-scrollbar{display:none}
.rv{flex:0 0 84%;scroll-snap-align:start;background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:22px;display:flex;flex-direction:column}
.stars{display:flex;gap:2px;color:#f5c542;margin-bottom:12px}.stars .s{width:18px;height:18px;fill:currentColor;stroke:none}
.rv blockquote{margin:0 0 14px;flex:1;font-size:1rem;line-height:1.55}
.rv-n{margin:0;font-weight:600}.rv-n span{color:var(--dim);font-weight:400}
.rvs-all{display:grid;overflow:visible;margin:0 0 24px;padding:0}
@media(min-width:900px){.rv{flex-basis:calc(33.33% - 10px)}.rvs-all{grid-template-columns:repeat(3,1fr)}}

/* membership banner */
.sec-mem{background:radial-gradient(120% 140% at 0% 0%,rgba(47,195,198,.25),transparent 55%),#071214;border-block:1px solid rgba(92,217,219,.2)}
.mem{display:grid;gap:24px;align-items:center}
.mem h2 .cy{display:block}
@media(min-width:900px){.mem{grid-template-columns:1.4fr 1fr}.mem .ctas{justify-content:flex-end}}

/* story */
.story{display:grid;gap:28px;align-items:center}
.story-pic{border-radius:var(--r);overflow:hidden;background:var(--card)}
.story-pic img{width:100%;height:100%;object-fit:cover;aspect-ratio:4/5}
.bros-card{position:relative;aspect-ratio:4/5}
.bros-card img,.bros-card video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.bros-card .bgv.on{opacity:1}
.bros-tag{position:absolute;left:16px;bottom:16px;right:16px;background:rgba(6,8,9,.78);backdrop-filter:blur(8px);border:1px solid var(--line);border-radius:14px;padding:14px 16px;display:flex;flex-direction:column}
.bros-tag b{font:400 1.6rem/1 var(--hf);letter-spacing:.02em}.bros-tag span{color:var(--muted);font-size:.85rem}
.story-t p{color:#d5dde0;font-size:1.08rem}
.story-t h2{margin-bottom:18px}
.sig{font:400 1.7rem/1.1 var(--hf);color:var(--cy)!important;letter-spacing:.02em;margin-top:18px}
@media(min-width:900px){.story{grid-template-columns:5fr 6fr;gap:64px}}

/* faq */
.faqs{display:grid;gap:10px;max-width:820px}
.faq{background:var(--card);border:1px solid var(--line);border-radius:14px}
.faq summary{display:flex;align-items:center;gap:14px;justify-content:space-between;padding:18px 20px;cursor:pointer;list-style:none;min-height:60px}
.faq summary::-webkit-details-marker{display:none}
.faq h3{font-size:1.02rem}
.faq-chev{color:var(--cy);transition:transform .3s}
.faq[open] .faq-chev{transform:rotate(180deg)}
.faq p{padding:0 20px 18px;margin:0;color:var(--muted)}

/* related */
.rels{display:grid;gap:12px}
.rel{display:flex;align-items:center;gap:16px;justify-content:space-between;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px 20px;color:var(--text);min-height:72px;transition:border-color .3s,transform .3s}
.rel:hover{border-color:var(--cy);text-decoration:none;transform:translateX(4px)}
.rel h3{margin-bottom:2px}.rel p{margin:0;color:var(--muted);font-size:.93rem}.rel .i{color:var(--cy)}
@media(min-width:900px){.rels{grid-template-columns:repeat(2,1fr)}}

/* text, compare, cities, gallery, shop */
.txt{max-width:720px}
.txt h2{margin-bottom:18px}
.txt p{color:#d5dde0;font-size:1.06rem}
.post h2{font-size:clamp(1.9rem,5vw,2.6rem);margin:34px 0 12px}
.post h3{font-size:1.15rem;margin:26px 0 8px}
.legal h2{font-size:1.9rem;margin:28px 0 10px}
.cmp-wrap{overflow-x:auto;border:1px solid var(--line);border-radius:var(--r);background:var(--card)}
.cmp{width:100%;border-collapse:collapse;min-width:520px;font-size:.95rem}
.cmp th,.cmp td{padding:14px 16px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
.cmp thead th{color:var(--cy);font:400 1.3rem/1 var(--hf);letter-spacing:.02em}
.cmp tbody th{font-weight:600}
.cmp td{color:var(--muted)}
.cmp tr:last-child>*{border-bottom:0}
.cities{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.cities a{display:flex;justify-content:space-between;align-items:center;min-height:52px;padding:0 16px;background:var(--card);border:1px solid var(--line);border-radius:12px;color:var(--text)}
.cities a:hover{border-color:var(--cy);text-decoration:none}
.cities small{color:var(--dim)}
@media(min-width:900px){.cities{grid-template-columns:repeat(4,1fr)}}
.gal{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.gal li{border-radius:14px;overflow:hidden;aspect-ratio:1;background:var(--card)}
.gal img{width:100%;height:100%;object-fit:cover}
@media(min-width:900px){.gal{grid-template-columns:repeat(3,1fr);gap:16px}}
.shop{display:grid;gap:12px;grid-template-columns:repeat(3,minmax(220px,1fr));overflow-x:auto;scroll-snap-type:x mandatory}
.shop li{border-radius:var(--r);overflow:hidden;aspect-ratio:4/5;scroll-snap-align:start}
.shop img{width:100%;height:100%;object-fit:cover}

/* instagram embeds: IG sets each player's own aspect ratio */
.ig-grid{columns:1;column-gap:16px;margin-bottom:24px}
.ig-item{break-inside:avoid;margin:0 0 16px;display:flex;justify-content:center}
.ig-item .instagram-media{margin:0!important;min-width:0!important;width:100%!important;max-width:540px!important;border-radius:14px!important;background:var(--card)!important;border:1px solid var(--line)!important}
.ig-item blockquote>a{display:grid;place-items:center;min-height:420px;color:var(--cy)}
@media(min-width:700px){.ig-grid{columns:2}}
@media(min-width:1050px){.ig-grid{columns:3}}

/* calculator */
.calc{display:grid;gap:14px;max-width:560px;background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:22px}
.calc-out{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid var(--line);padding-top:14px}
.calc-out small{color:var(--muted)}.calc-out b{font:400 3rem/1 var(--hf);color:var(--cy)}

/* forms */
label{display:grid;gap:6px;font-weight:600;font-size:.93rem}
label small{color:var(--dim);font-weight:400}
input,select,textarea{width:100%;min-height:52px;padding:12px 14px;border-radius:12px;border:1.5px solid var(--line2);background:#0a0e10;color:var(--text);font:500 16px/1.3 var(--bf)}
textarea{min-height:84px;resize:vertical}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--cy);box-shadow:0 0 0 4px rgba(92,217,219,.15)}
.chk{display:flex;align-items:center;gap:12px;font-weight:500;min-height:48px;cursor:pointer}
.chk input{width:24px;height:24px;min-height:0;accent-color:var(--cy)}
.file{display:flex;align-items:center;gap:12px;min-height:56px;padding:0 16px;border:1.5px dashed var(--line2);border-radius:12px;cursor:pointer;font-weight:500;color:var(--muted)}
.file .i{color:var(--cy)}
.file input{position:absolute;opacity:0;width:1px;height:1px;min-height:0}
.form-msg{margin:0;min-height:1.4em;font-weight:600}
.form-msg.ok{color:var(--cy)}.form-msg.err{color:#ff9b8a}
.qf{display:grid;gap:14px;max-width:560px;background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:22px}

/* booking widget */
.bk{max-width:720px;display:grid;gap:12px}
.bk-step{background:var(--card);border:1px solid var(--line);border-radius:var(--r);overflow:hidden;transition:border-color .3s}
.bk-step.is-open{border-color:rgba(92,217,219,.5)}
.bk-h{width:100%;display:flex;align-items:center;gap:14px;padding:16px 18px;min-height:64px;background:none;border:0;color:var(--text);font:600 1.05rem var(--bf);text-align:left;cursor:pointer}
.bk-step:not(.is-done):not(.is-open) .bk-h{cursor:default;opacity:.55}
.bk-n{width:34px;height:34px;flex:none;border-radius:50%;display:grid;place-items:center;border:1.5px solid var(--line2);font-size:.95rem}
.is-open .bk-n{background:var(--cy);border-color:var(--cy);color:var(--cy-ink)}
.is-done .bk-n{background:rgba(92,217,219,.15);border-color:var(--cy);color:var(--cy)}
.bk-s{margin-left:auto;color:var(--cy);font-weight:600;font-size:.93rem;text-align:right}
.bk-b{display:none;padding:0 18px 20px;gap:14px}
.is-open .bk-b{display:grid}
.opts{display:grid;gap:10px}
.opt{display:grid;grid-template-columns:1fr auto;gap:2px 12px;align-items:center;text-align:left;width:100%;min-height:64px;padding:14px 16px;border-radius:14px;border:1.5px solid var(--line2);background:#0a0e10;color:var(--text);font:inherit;cursor:pointer;transition:border-color .2s,background .2s}
.opt b{font-weight:600}.opt small{grid-column:1;color:var(--muted);font-size:.88rem}.opt em{grid-row:1/span 2;grid-column:2;font-style:normal;font-weight:700;color:var(--cy)}
.opt:hover{border-color:rgba(92,217,219,.6)}
.opt[aria-checked=true]{border-color:var(--cy);background:rgba(92,217,219,.1)}
.opts-size .opt{min-height:56px}
@media(min-width:640px){.opts{grid-template-columns:1fr 1fr}}
.tiers{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.chip{min-height:48px;padding:0 18px;border-radius:999px;border:1.5px solid var(--line2);background:#0a0e10;color:var(--text);font:600 .95rem var(--bf);cursor:pointer}
.chip[aria-pressed=true]{border-color:var(--cy);background:var(--cy);color:var(--cy-ink)}
.chip:disabled{opacity:.35;cursor:not-allowed}
.days,.times{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;scrollbar-width:thin}
.times{flex-wrap:wrap;overflow:visible}
.day{flex:none;min-width:72px;min-height:64px;display:grid;place-items:center;gap:0;line-height:1.1;border-radius:14px}
.day small{font-weight:500;color:inherit;opacity:.75;font-size:.75rem;text-transform:uppercase;letter-spacing:.08em}
.bk-price{display:flex;justify-content:space-between;align-items:baseline;padding:14px 16px;border-radius:14px;background:rgba(92,217,219,.08);border:1px solid rgba(92,217,219,.3)}
.bk-price b{font:400 2.4rem/1 var(--hf);color:var(--cy)}
.bk-sum{color:var(--muted);font-size:.93rem;background:#0a0e10;border-radius:12px;padding:12px 14px}
.bk-sum b{color:var(--text)}
.more summary{cursor:pointer;color:var(--cy);font-weight:600;min-height:44px;display:flex;align-items:center}
.more[open]{display:grid;gap:12px}
.bk-done{text-align:center;padding:28px 20px;background:var(--card);border:1px solid var(--cy);border-radius:var(--r)}
.bk-done h3{font:400 2.4rem/1 var(--hf);color:var(--cy);margin-bottom:10px}

/* contact + footer */
.contact{display:grid;gap:28px}
.nap{font-size:1.15rem}
.hours{display:grid;gap:6px;margin:0 0 20px;max-width:320px}
.hours li{display:flex;justify-content:space-between;gap:12px;color:var(--muted)}.hours b{color:var(--text);font-weight:600}
.map,.ftr-map{border-radius:var(--r);overflow:hidden;border:1px solid var(--line);min-height:300px;background:var(--card)}
.map iframe,.ftr-map iframe{width:100%;height:100%;min-height:300px;border:0;filter:grayscale(.3) invert(.92) hue-rotate(180deg) contrast(.9)}
@media(min-width:900px){.contact{grid-template-columns:1fr 1.2fr;align-items:stretch}}
.ftr{background:#030405;border-top:1px solid var(--line);padding:56px 0 24px;font-size:.95rem}
.ftr-top{display:grid;gap:28px;margin-bottom:40px}
.ftr-nap img{height:44px;width:auto;margin-bottom:16px}
.ftr-nap p{color:var(--muted)}.ftr-nap b{color:var(--text)}
.ref{display:flex;gap:10px;align-items:center;margin-top:16px;color:var(--cy)!important;font-weight:600}
.ftr-links{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-bottom:36px}
.ftr-links h4{font:600 .78rem/1 var(--bf);letter-spacing:.18em;text-transform:uppercase;color:var(--dim);margin:0 0 14px}
.ftr-links li a{display:inline-flex;align-items:center;min-height:36px;color:var(--muted)}
.ftr-links li a:hover{color:var(--cy)}
.ftr-badge{flex-basis:100%;margin-top:8px}.ftr-badge img{display:block;max-width:100%;height:auto}
.ftr-b{border-top:1px solid var(--line);padding-top:20px;color:var(--dim);font-size:.85rem}
.ftr-b a{color:var(--muted)}
@media(min-width:900px){.ftr-top{grid-template-columns:1fr 1.3fr}.ftr-links{grid-template-columns:repeat(3,1fr)}}

/* sticky mobile action bar */
.sbar{position:fixed;left:0;right:0;bottom:0;z-index:60;display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(6,8,9,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-top:1px solid var(--line)}
.sbar .btn{--h:54px;padding:0 10px}
@media(min-width:1240px){.sbar{display:none}body{padding-bottom:0}}

@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .reveal{opacity:1;transform:none}
}
`;
