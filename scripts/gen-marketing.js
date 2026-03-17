const fs = require("fs");
const path = require("path");

const iconBuf = fs.readFileSync(
  path.join(__dirname, "../artifacts/iching-photo/assets/images/icon.png")
);
const iconSrc = "data:image/png;base64," + iconBuf.toString("base64");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Food4Thoth I Ching Oracle — Ancient Wisdom, Modern Divination</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--gold:#C9A84C;--gold-light:#E8C97A;--gold-dim:#9A7A32;--black:#0D0D0D;--dark2:#1A1A1A;--dark3:#222222;--text:#F0E8D8;--muted:#9A8E78;--border:rgba(201,168,76,0.2)}
html{scroll-behavior:smooth}
body{background:var(--black);color:var(--text);font-family:'Inter',sans-serif;line-height:1.6;overflow-x:hidden}

/* HERO */
.hero{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:80px 24px 60px;position:relative;overflow:hidden}
.hero::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 80% 60% at 50% 0%,rgba(201,168,76,.12) 0%,transparent 70%),radial-gradient(ellipse 40% 40% at 20% 80%,rgba(155,114,207,.08) 0%,transparent 60%),radial-gradient(ellipse 40% 40% at 80% 80%,rgba(76,175,125,.06) 0%,transparent 60%);pointer-events:none}
.hero-symbols{font-size:clamp(18px,3.5vw,28px);letter-spacing:14px;color:var(--gold);margin-bottom:36px;animation:fadeDown 1s ease both}
.app-icon{width:clamp(120px,20vw,172px);height:clamp(120px,20vw,172px);border-radius:28%;object-fit:cover;border:2px solid var(--gold);box-shadow:0 0 60px rgba(201,168,76,.3),0 0 120px rgba(201,168,76,.1);margin-bottom:32px;animation:fadeDown 1s .1s ease both,pulse 4s 1.5s ease-in-out infinite}
.hero-title{font-family:'Playfair Display',serif;font-size:clamp(36px,7vw,72px);font-weight:700;color:var(--gold);line-height:1.1;letter-spacing:-1px;animation:fadeDown 1s .2s ease both}
.hero-subtitle{font-family:'Playfair Display',serif;font-size:clamp(15px,2vw,21px);font-style:italic;color:var(--muted);margin-top:12px;animation:fadeDown 1s .3s ease both}
.hero-desc{max-width:640px;margin:28px auto 0;font-size:clamp(15px,1.8vw,17px);color:rgba(240,232,216,.75);line-height:1.8;font-weight:300;animation:fadeDown 1s .4s ease both}
.hero-cta{margin-top:44px;display:flex;gap:16px;flex-wrap:wrap;justify-content:center;animation:fadeDown 1s .5s ease both}

/* BUTTONS */
.btn-primary{display:inline-flex;align-items:center;gap:10px;background:var(--gold);color:var(--black);font-weight:600;font-size:15px;padding:14px 28px;border-radius:50px;text-decoration:none;letter-spacing:.3px;transition:all .2s;box-shadow:0 4px 24px rgba(201,168,76,.3)}
.btn-primary:hover{background:var(--gold-light);box-shadow:0 8px 36px rgba(201,168,76,.45);transform:translateY(-2px)}
.btn-secondary{display:inline-flex;align-items:center;gap:10px;background:transparent;color:var(--gold);font-weight:500;font-size:15px;padding:14px 28px;border-radius:50px;border:1.5px solid var(--gold);text-decoration:none;transition:all .2s}
.btn-secondary:hover{background:rgba(201,168,76,.08);transform:translateY(-2px)}

/* DIVIDER */
.divider{display:flex;align-items:center;gap:16px;padding:0 40px;margin:60px 0}
.divider::before,.divider::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--border),transparent)}
.divider span{color:var(--gold);font-size:20px;letter-spacing:8px}

/* SECTIONS */
section{padding:80px 24px}
.container{max-width:1100px;margin:0 auto}
.label{font-size:11px;font-weight:600;letter-spacing:3px;color:var(--gold-dim);text-transform:uppercase;text-align:center;margin-bottom:12px}
.stitle{font-family:'Playfair Display',serif;font-size:clamp(26px,4vw,44px);color:var(--gold);text-align:center;margin-bottom:16px;line-height:1.2}
.sbody{text-align:center;color:var(--muted);font-size:16px;max-width:600px;margin:0 auto 52px;line-height:1.8}

/* METHODS */
.methods-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px}
.method-card{background:var(--dark2);border:1px solid var(--border);border-radius:20px;padding:28px 24px;transition:all .3s;position:relative;overflow:hidden}
.method-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:var(--card-accent,var(--gold));opacity:0;transition:opacity .3s}
.method-card:hover{border-color:var(--card-accent,var(--gold));transform:translateY(-4px);box-shadow:0 20px 60px rgba(0,0,0,.5)}
.method-card:hover::before{opacity:1}
.method-icon{font-size:32px;margin-bottom:16px;display:block}
.method-title{font-family:'Playfair Display',serif;font-size:20px;color:var(--text);margin-bottom:10px}
.method-body{font-size:14px;color:var(--muted);line-height:1.7}

/* FEATURES */
.features-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px}
.feat{display:flex;align-items:flex-start;gap:16px;padding:20px;background:var(--dark2);border:1px solid var(--border);border-radius:14px}
.feat-dot{width:8px;height:8px;border-radius:50%;background:var(--gold);flex-shrink:0;margin-top:8px}
.feat-text{font-size:14px;color:var(--muted);line-height:1.6}
.feat-text strong{color:var(--text);font-weight:500;display:block;margin-bottom:3px;font-size:15px}

/* TRIGRAMS */
.trigrams-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
@media(max-width:580px){.trigrams-grid{grid-template-columns:repeat(2,1fr)}}
.trig{background:var(--dark2);border:1px solid var(--border);border-radius:14px;padding:20px 14px;text-align:center;transition:all .2s}
.trig:hover{border-color:rgba(201,168,76,.5)}
.trig-sym{font-size:30px;color:var(--gold);display:block;margin-bottom:8px}
.trig-name{font-family:'Playfair Display',serif;font-size:15px;color:var(--text);margin-bottom:3px}
.trig-meaning{font-size:12px;color:var(--muted);line-height:1.4}

/* QUOTE */
.quote-section{background:linear-gradient(135deg,var(--dark2),var(--dark3));border-top:1px solid var(--border);border-bottom:1px solid var(--border)}
.quote-box{max-width:720px;margin:0 auto;text-align:center}
.qmark{font-family:'Playfair Display',serif;font-size:80px;color:var(--gold);line-height:.5;margin-bottom:20px;display:block;opacity:.35}
.qtext{font-family:'Playfair Display',serif;font-size:clamp(17px,2.5vw,25px);font-style:italic;color:var(--text);line-height:1.75;margin-bottom:24px}
.qattr{font-size:12px;color:var(--gold-dim);letter-spacing:1.5px;text-transform:uppercase}

/* STEPS */
.steps-list{display:flex;flex-direction:column;gap:18px;max-width:720px;margin:0 auto}
.step-row{display:flex;align-items:flex-start;gap:20px;padding:22px;background:var(--dark2);border:1px solid var(--border);border-radius:16px;transition:all .2s}
.step-row:hover{border-color:rgba(201,168,76,.4)}
.step-num{width:34px;height:34px;border-radius:50%;background:var(--gold);color:var(--black);font-weight:700;font-size:14px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.step-content h4{font-family:'Playfair Display',serif;font-size:16px;color:var(--text);margin-bottom:5px}
.step-content p{font-size:14px;color:var(--muted);line-height:1.7}

/* ABOUT */
.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}
@media(max-width:680px){.about-grid{grid-template-columns:1fr}}
.about-text h3{font-family:'Playfair Display',serif;font-size:28px;color:var(--gold);margin-bottom:16px}
.about-text p{font-size:15px;color:var(--muted);line-height:1.9;margin-bottom:14px}
.values{display:flex;flex-direction:column;gap:12px}
.value-row{display:flex;align-items:center;gap:14px;padding:14px 18px;background:var(--dark2);border:1px solid var(--border);border-radius:12px}
.value-icon{font-size:22px;flex-shrink:0}
.value-label{font-size:14px;color:var(--muted);line-height:1.5}
.value-label strong{color:var(--text);display:block;font-weight:500}

/* CTA BOTTOM */
.cta-section{text-align:center;padding:100px 24px;background:radial-gradient(ellipse 70% 70% at 50% 50%,rgba(201,168,76,.07) 0%,transparent 70%)}
.cta-title{font-family:'Playfair Display',serif;font-size:clamp(28px,5vw,52px);color:var(--gold);margin-bottom:16px;line-height:1.2}
.cta-sub{font-size:17px;color:var(--muted);max-width:480px;margin:0 auto 40px;line-height:1.7}
.cta-btns{display:flex;gap:16px;flex-wrap:wrap;justify-content:center}

/* FOOTER */
footer{border-top:1px solid var(--border);padding:40px 24px;text-align:center}
.footer-syms{font-size:18px;color:var(--gold);letter-spacing:10px;margin-bottom:16px;opacity:.55}
.footer-copy{font-size:13px;color:var(--muted);line-height:1.9}
.footer-copy a{color:var(--gold-dim);text-decoration:none}

/* ANIMATIONS */
@keyframes fadeDown{from{opacity:0;transform:translateY(-16px)}to{opacity:1;transform:translateY(0)}}
@keyframes pulse{0%,100%{box-shadow:0 0 60px rgba(201,168,76,.3),0 0 120px rgba(201,168,76,.1)}50%{box-shadow:0 0 80px rgba(201,168,76,.5),0 0 160px rgba(201,168,76,.18)}}

@media(max-width:480px){.hero-cta{flex-direction:column;align-items:center}.btn-primary,.btn-secondary{width:100%;max-width:280px;justify-content:center}}
</style>
</head>
<body>

<!-- HERO -->
<section class="hero">
  <div class="hero-symbols">&#9776; &#9783; &#9779; &#9780; &#9781; &#9778; &#9782; &#9777;</div>
  <img class="app-icon" src="${iconSrc}" alt="Food4Thoth I Ching Oracle">
  <h1 class="hero-title">Food4Thoth<br>I Ching Oracle</h1>
  <p class="hero-subtitle">Ancient Wisdom &middot; Modern Divination</p>
  <p class="hero-desc">A multidimensional divination experience blending the 3,000-year-old Book of Changes with fractal generative art and personal photo analysis. Four unique paths to 64 hexagrams and infinite insight.</p>
  <div class="hero-cta">
    <a href="#" class="btn-primary">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
      Download on the App Store
    </a>
    <a href="https://food4thoth.com" class="btn-secondary" target="_blank">&#127760; Visit Food4Thoth</a>
  </div>
</section>

<div class="divider"><span>&#9776; &#9783; &#9779;</span></div>

<!-- METHODS -->
<section id="features">
  <div class="container">
    <p class="label">Four Paths to Wisdom</p>
    <h2 class="stitle">Choose Your Oracle Method</h2>
    <p class="sbody">Whether you trust spontaneity, deliberate intention, visual art, or personal memory &mdash; every path resolves to the same 64-hexagram wisdom tradition.</p>
    <div class="methods-grid">
      <div class="method-card" style="--card-accent:#C9A84C">
        <span class="method-icon">&#128302;</span>
        <h3 class="method-title">Coin Toss</h3>
        <p class="method-body">A digital recreation of the classical three-coin method. Cast all six lines instantly or build them one at a time for a fully authentic reading experience.</p>
      </div>
      <div class="method-card" style="--card-accent:#7B9EA8">
        <span class="method-icon">&#9997;&#65039;</span>
        <h3 class="method-title">Manual Input</h3>
        <p class="method-body">Select each line by hand &mdash; solid, broken, or changing &mdash; for complete deliberate control. Mix manual and auto input to suit your intuition.</p>
      </div>
      <div class="method-card" style="--card-accent:#9B72CF">
        <span class="method-icon">&#127756;</span>
        <h3 class="method-title">Fractal Oracle</h3>
        <p class="method-body">Draw on the canvas and let generative fractal art &mdash; Flow Fields, Julia Sets, Mandelbrot, Ferns &mdash; translate your strokes into hexagram lines. Rarely repeats.</p>
      </div>
      <div class="method-card" style="--card-accent:#C97B4C">
        <span class="method-icon">&#128247;</span>
        <h3 class="method-title">Photo Oracle</h3>
        <p class="method-body">Select any photo from your device. The app analyzes its color composition to generate a hexagram unique to that exact image &mdash; every photo tells a different story.</p>
      </div>
    </div>
  </div>
</section>

<div class="divider"><span>&#9781; &#9778; &#9782; &#9777;</span></div>

<!-- QUOTE -->
<section class="quote-section">
  <div class="container">
    <div class="quote-box">
      <span class="qmark">&ldquo;</span>
      <p class="qtext">The I Ching does not offer predictions &mdash; it offers mirrors. Each hexagram reflects the present moment, inviting you to see your situation through the timeless lens of natural change.</p>
      <p class="qattr">&mdash; Food4Thoth Philosophy</p>
    </div>
  </div>
</section>

<div class="divider"><span>&#9776; &#9783; &#9781;</span></div>

<!-- FEATURES -->
<section>
  <div class="container">
    <p class="label">Everything You Need</p>
    <h2 class="stitle">Built for Deep Divination</h2>
    <p class="sbody">Every feature designed to deepen your connection with the oracle.</p>
    <div class="features-grid">
      <div class="feat"><div class="feat-dot"></div><div class="feat-text"><strong>Full 64-Hexagram Library</strong>Names, descriptions, line meanings, and changing line interpretations for all 64 hexagrams.</div></div>
      <div class="feat"><div class="feat-dot" style="background:#9B72CF"></div><div class="feat-text"><strong>Yarrow Stalk Ceremony</strong>A 19-frame ceremonial animation plays with each reading &mdash; toggleable for those who prefer a quieter experience.</div></div>
      <div class="feat"><div class="feat-dot" style="background:#4CAF7D"></div><div class="feat-text"><strong>Saved Reading Journal</strong>Every reading stored locally. Filter by method, search by hexagram name, and reflect over time.</div></div>
      <div class="feat"><div class="feat-dot" style="background:#7B9EA8"></div><div class="feat-text"><strong>Dark &amp; Light Mode</strong>Gold on ink-black for night sessions; parchment on cream for daytime contemplation.</div></div>
      <div class="feat"><div class="feat-dot" style="background:#C97B4C"></div><div class="feat-text"><strong>7 Fractal Types</strong>Flow Field, Spiral, Tree, Julia Set, Mandelbrot, Labyrinth, and Barnsley Fern &mdash; each generating unique hexagram energy.</div></div>
      <div class="feat"><div class="feat-dot" style="background:#C9A84C"></div><div class="feat-text"><strong>Changing Lines &amp; Second Hexagram</strong>Changing lines flip to their opposites, revealing the evolved hexagram representing potential outcomes.</div></div>
    </div>
  </div>
</section>

<div class="divider"><span>&#9780; &#9778; &#9782; &#9777;</span></div>

<!-- TRIGRAMS -->
<section>
  <div class="container">
    <p class="label">The Eight Trigrams</p>
    <h2 class="stitle">The Foundation of All 64 Hexagrams</h2>
    <p class="sbody">Each hexagram is built from two trigrams. Their interaction creates the full spectrum of the I&nbsp;Ching's wisdom.</p>
    <div class="trigrams-grid">
      <div class="trig"><span class="trig-sym">&#9776;</span><div class="trig-name">Qian</div><div class="trig-meaning">Heaven &middot; Creative force</div></div>
      <div class="trig"><span class="trig-sym">&#9783;</span><div class="trig-name">Kun</div><div class="trig-meaning">Earth &middot; Receptive force</div></div>
      <div class="trig"><span class="trig-sym">&#9779;</span><div class="trig-name">Zhen</div><div class="trig-meaning">Thunder &middot; Movement</div></div>
      <div class="trig"><span class="trig-sym">&#9780;</span><div class="trig-name">Xun</div><div class="trig-meaning">Wind &middot; Gentle penetration</div></div>
      <div class="trig"><span class="trig-sym">&#9781;</span><div class="trig-name">Kan</div><div class="trig-meaning">Water &middot; Danger, depth</div></div>
      <div class="trig"><span class="trig-sym">&#9778;</span><div class="trig-name">Li</div><div class="trig-meaning">Fire &middot; Clarity</div></div>
      <div class="trig"><span class="trig-sym">&#9782;</span><div class="trig-name">Gen</div><div class="trig-meaning">Mountain &middot; Stillness</div></div>
      <div class="trig"><span class="trig-sym">&#9777;</span><div class="trig-name">Dui</div><div class="trig-meaning">Lake &middot; Joy</div></div>
    </div>
  </div>
</section>

<div class="divider"><span>&#9779; &#9780; &#9781;</span></div>

<!-- STEPS -->
<section>
  <div class="container">
    <p class="label">How It Works</p>
    <h2 class="stitle">Your Reading in Six Steps</h2>
    <p class="sbody">From question to insight in minutes.</p>
    <div class="steps-list">
      <div class="step-row"><div class="step-num">1</div><div class="step-content"><h4>Prepare Your Space</h4><p>Find a quiet moment. Hold your question clearly in mind &mdash; the more focused your intention, the more resonant the reading.</p></div></div>
      <div class="step-row"><div class="step-num">2</div><div class="step-content"><h4>Choose Your Method</h4><p>Coin Toss for spontaneity &middot; Manual for deliberate control &middot; Fractal for visual intuition &middot; Photo for capturing a moment's energy.</p></div></div>
      <div class="step-row"><div class="step-num">3</div><div class="step-content"><h4>Cast the Hexagram</h4><p>Six lines are determined bottom to top. Each is Yin or Yang, and optionally changing &mdash; mirroring the flux of the present moment.</p></div></div>
      <div class="step-row"><div class="step-num">4</div><div class="step-content"><h4>Read the Primary Hexagram</h4><p>The name and description reflect the current situation &mdash; the inner condition, outer circumstance, and guiding theme.</p></div></div>
      <div class="step-row"><div class="step-num">5</div><div class="step-content"><h4>Explore Changing Lines</h4><p>Changing lines (values 6 or 9) carry specific wisdom about movement, tension, and what demands your attention right now.</p></div></div>
      <div class="step-row"><div class="step-num">6</div><div class="step-content"><h4>Discover the Second Hexagram</h4><p>Changing lines flip to their opposites, revealing the evolved hexagram &mdash; the potential outcome and direction of transformation.</p></div></div>
    </div>
  </div>
</section>

<div class="divider"><span>&#9776; &#9778; &#9777;</span></div>

<!-- ABOUT -->
<section>
  <div class="container">
    <div class="about-grid">
      <div class="about-text">
        <h3>About Food4Thoth</h3>
        <p>Food4Thoth is a digital garden where ancient wisdom meets modern innovation &mdash; inspired by Thoth, the Egyptian deity of knowledge, writing, and creative intelligence.</p>
        <p>The platform brings together artists, mystics, and community builders through collaborative projects spanning divination, generative art, interactive tools, and esoteric exploration.</p>
        <p style="font-style:italic;color:#9A7A32;">Designed, coded &amp; curated by DeJahn<br>under Artabillies &amp; Food4Thoth.</p>
      </div>
      <div class="values">
        <div class="value-row"><span class="value-icon">&#127912;</span><div class="value-label"><strong>Creativity</strong>A celebration of art, imagination, and innovation.</div></div>
        <div class="value-row"><span class="value-icon">&#128301;</span><div class="value-label"><strong>Exploration</strong>Encouraging curiosity and the pursuit of knowledge.</div></div>
        <div class="value-row"><span class="value-icon">&#129309;</span><div class="value-label"><strong>Community</strong>Building connections through shared wisdom.</div></div>
        <div class="value-row"><span class="value-icon">&#10024;</span><div class="value-label"><strong>Innovation</strong>Bringing new dimensions to ancient practices.</div></div>
      </div>
    </div>
  </div>
</section>

<!-- CTA BOTTOM -->
<section class="cta-section">
  <h2 class="cta-title">Begin Your Reading</h2>
  <p class="cta-sub">The oracle is ready. Your question is the key. Download Food4Thoth I Ching Oracle and step into 3,000 years of wisdom.</p>
  <div class="cta-btns">
    <a href="#" class="btn-primary">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
      Download on the App Store
    </a>
    <a href="https://food4thoth.com" class="btn-secondary" target="_blank">&#127760; food4thoth.com</a>
  </div>
</section>

<!-- FOOTER -->
<footer>
  <div class="footer-syms">&#9776; &#9783; &#9779; &#9780; &#9781; &#9778; &#9782; &#9777;</div>
  <p class="footer-copy">
    &copy; 2025 Food4Thoth &middot; All rights reserved<br>
    Designed &amp; curated by DeJahn under <strong>Artabillies &amp; Food4Thoth</strong><br>
    <a href="https://food4thoth.com" target="_blank">food4thoth.com</a>
    &nbsp;&middot;&nbsp;
    Unauthorized redistribution or modification without explicit permission is prohibited.
  </p>
</footer>

</body>
</html>`;

const outPath = path.join(__dirname, "../food4thoth-iching-marketing.html");
fs.writeFileSync(outPath, html, "utf8");
const size = fs.statSync(outPath).size;
console.log("Written to:", outPath);
console.log("File size:", (size / 1024 / 1024).toFixed(2) + " MB");
