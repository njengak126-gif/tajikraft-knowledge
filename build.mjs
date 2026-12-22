import fs from 'node:fs';
import path from 'node:path';
import { siteConfig } from './src/data/site-config.js';
import { images } from './src/data/images.js';
import { renderHeader } from './src/components/navigation.js';
import { renderFooter } from './src/components/footer.js';

const root = process.cwd();
const out = path.join(root, 'dist');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const site = {
  name: 'TajiKraft Knowledge',
  url: siteConfig.siteUrl,
  productUrl: siteConfig.productUrl,
  description: 'An independent educational publication exploring hairstyles, hair characteristics, thoughtful salon consultations and personalised beauty technology.',
};
const pages = [
 {
  path:'/',
  nav:'Home',
  title:'TajiKraft Knowledge — A more considered way to choose a hairstyle',
  description:'Explore practical hairstyle guides, learn how hair and facial characteristics can inform a look, and prepare for more thoughtful salon consultations.',
  eyebrow:'A field guide to your next look',
  h1:'Good hair decisions begin with better questions.',
  intro:'TajiKraft Knowledge is an independent educational space for understanding hairstyles, hair characteristics and the conversations that help turn an idea into a wearable look.',
  image:'home.featured',
  imageLabel:'Editorial hairstyle study',
  blocks:[
   ['A hairstyle is more than a reference photo','The same cut can look and behave differently across hair textures, densities, lengths and routines. Learning the language around those differences helps make a style easier to discuss and adapt.'],
   ['Start with what you want to know','Explore our hairstyle guides to compare shapes and upkeep, or learn how facial proportions and hair characteristics may influence a choice. These are useful starting points—not rules for what anyone should wear.'],
   ['Set a practical maintenance boundary','Decide how much styling and upkeep you can make room for before comparing references. Share that boundary with your barber or stylist; they can discuss whether the shape or finish can be adjusted to fit it.']
  ],
  cards:[['Hairstyle guides','Compare popular styles, silhouettes and upkeep.','/hairstyle-guides/'],['Face shapes & hair','Explore texture, density, length and proportion.','/face-shapes-and-hair/'],['Salon & barber knowledge','Make your next consultation more productive.','/salon-and-barber-knowledge/']],
  cta:'When you are ready, TajiKraft brings these considerations into a guided hairstyle consultation.',
  ctaLink:'product'
 },
 {path:'/hairstyle-guides/',nav:'Hairstyle guides',title:'Hairstyle Guides: Waves, Tapers, Coils & Locs | TajiKraft',description:'Understand 360 waves, taper fades, short coils, two-strand twists and traditional locs—including their defining features and practical upkeep.',eyebrow:'The style library',h1:'Hairstyles, explained with care.',intro:'A hairstyle guide is most helpful when it describes what a style involves, how it is shaped and what upkeep may look like. Your barber or stylist can adapt any reference to your hair and preferences.',image:'hairstyles.waves',imageLabel:'360 waves hairstyle reference',blocks:[['What makes a taper different?','A taper gradually shortens hair around the sideburns and neckline while leaving more length above. “Low”, “mid” and “high” describe where that transition begins; the exact result depends on the starting length and the shape you and your barber agree on.'],['Low, mid and high tapers compared','A low taper keeps the transition close to the hairline. A mid taper starts higher around the temple and ear. A high taper brings the shorter area farther up the sides. Bring a reference and point out where you want the blend to begin—labels can vary between barbers.'],['Waves: pattern and routine','360 waves are a brushed wave pattern that wraps around the head. Wave definition depends on hair characteristics, brushing technique and consistent care; results vary. A low taper can leave the wave pattern prominent across the crown while cleaning up the perimeter.'],['Coils, twists and locs','Short coils emphasize small, defined sections of coiled hair. Two-strand twists are created by wrapping two sections around each other. Traditional locs form and mature over time through a chosen method and ongoing care. Discuss desired size, starting length, maintenance and scalp comfort with a knowledgeable professional.'],['A useful comparison','A taper is a cut shape at the sides and neckline; waves are a pattern across the hair. They can be combined. Twists and locs describe ways of wearing or forming textured hair, with different time horizons and care routines. Ask for the silhouette you like, not just a name.'],['How to use a reference image','Show images from more than one angle when possible. Explain what you like in each—perhaps the outline, length on top, or how the sides transition. A reference communicates direction, not a promise of an identical result.'] ],cards:[['Face shapes & hair','See how texture and proportions work together.','/face-shapes-and-hair/'],['Salon consultation basics','Turn inspiration into a clear conversation.','/salon-and-barber-knowledge/']],cta:'TajiKraft can help you explore styles against your stated preferences.',ctaLink:'product'},
 {path:'/face-shapes-and-hair/',nav:'Face shapes & hair',title:'Face Shapes, Hair Texture & Hairstyle Suitability | TajiKraft',description:'Learn how facial proportions, straight-to-coily texture, hair density and length can inform hairstyle conversations—without rigid rules.',eyebrow:'Understand the ingredients',h1:'A look takes shape through more than one feature.',intro:'Face-shape labels can be a helpful visual shorthand, but they are not scientific prescriptions for what will suit you. Hairstyle choices also reflect hair texture, density, length, personal style and the person wearing the look.',image:'faceShapes.education',imageLabel:'Face proportions educational illustration',blocks:[['Do face shapes determine which hairstyles suit you?','No. Face-shape categories are a simplified way to describe proportions, not rules that dictate a “right” hairstyle. They can help you talk about balance or silhouette, while your preferences and hair characteristics remain central.'],['Facial proportions as one conversation tool','People may describe faces as oval, round, square, heart-shaped or oblong. These words point to perceived relationships among forehead, cheekbone, jaw and face length; boundaries overlap and people do not always fit a single category. Think in terms of the features or proportions you want a style to highlight.'],['Straight, wavy, curly and coily hair','Texture describes the visible shape pattern of hair strands, often discussed along a spectrum from straight through wavy and curly to coily. The pattern affects how length, volume and shape appear, but texture alone does not predict a single outcome or define a person’s hair-care needs.'],['What do density and length change?','Density describes how closely hair grows across the scalp; it is different from strand thickness. Length changes the shapes a stylist can create and how a style moves. Both influence the visual result alongside texture, cut, styling choices and personal routine.'],['Bring the factors together','Imagine choosing a short tapered style: the blend height, length left on top, natural growth pattern, hair density and desired upkeep all matter. Facial proportions may inform the outline you prefer, but they do not override your taste or a professional’s practical advice.'],['Questions to help you choose','What do I like about this reference? How does my hair behave at its current length? What upkeep am I comfortable with? Which parts of my face or silhouette do I want the shape to emphasize? These questions make a more useful starting point than trying to match a label.'] ],cards:[['Explore hairstyle guides','See how different cuts and patterns are described.','/hairstyle-guides/'],['Prepare for a consultation','Share preferences and expectations clearly.','/salon-and-barber-knowledge/']],cta:'Explore styles with TajiKraft as a conversation aid, not a substitute for your judgement.',ctaLink:'product'},
 {
  path:'/salon-and-barber-knowledge/',
  nav:'Salon & barber knowledge',
  title:'Salon & Barber Consultation Guide | TajiKraft Knowledge',
  description:'Prepare for a productive salon or barber consultation with clear preferences, useful reference photos and realistic conversations about styling and upkeep.',
  eyebrow:'Better conversations, better clarity',
  h1:'The best consultation is a conversation.',
  intro:'A good salon or barber consultation gives both people room to understand the goal. Clear references, honest expectations and practical questions can help turn an idea into a plan that fits your hair and routine.',
  image:'salon.consultation',
  imageLabel:'Salon consultation visual placeholder',
  blocks:[
   ['How can I explain the hairstyle I want?','Describe what you like and where you want length or shape, then show reference images from useful angles. Mention what you do not want, how you usually style your hair and what maintenance you can realistically keep up with.'],
   ['Reference images are starting points','A photograph helps communicate shape, finish and proportions. It cannot capture every detail about the person’s hair or styling process. Choose examples that show the feature you want, and ask your professional what can be adapted to your hair.'],
   ['Discuss practical expectations before the cut','Ask what the style involves day to day, how often it may need refreshing and what products or tools might be useful. If a look requires more styling than you want to do, say so. Your professional can discuss alternatives without treating your preference as a problem.'],
   ['A five-step consultation conversation','1) Explain the goal and your everyday routine. 2) Show a few references and point out the details you like. 3) Ask what is feasible with your current hair and what might need adapting. 4) Agree on the top length, outline, blend height and neckline before work begins. 5) Confirm the expected styling and maintenance.']
  ],
  cards:[['How TajiKraft works','Understand the five-stage consultation.','/how-tajikraft-works/'],['Hairstyle guides','Learn the language for styles and upkeep.','/hairstyle-guides/']],
  cta:'Read how TajiKraft frames a guided hairstyle consultation.',
  ctaLink:'/how-tajikraft-works/'
 },
 {
  path:'/how-tajikraft-works/',
  nav:'How TajiKraft works',
  title:'How TajiKraft Works: A Guided Hairstyle Consultation',
  description:'See TajiKraft’s five-stage professional consultation: customer photograph, facial analysis, hair profile, ranked hairstyle options and a consultation summary.',
  eyebrow:'A guided consultation',
  h1:'Your preferences, considered together.',
  intro:'TajiKraft describes a five-stage professional consultation, from a customer photograph to a summary for discussion and next steps. Ranked hairstyle options are guidance for a conversation—not a guarantee that a style will suit everyone.',
  image:'process.consultation',
  imageLabel:'TajiKraft consultation process visual placeholder',
  blocks:[
   ['Stage 1: Customer photograph','The published consultation overview starts with capturing a clear, front-facing customer photograph.'],
   ['Stage 2: Facial analysis','The overview describes exploring normalized facial proportions and face-shape alternatives.'],
   ['Stage 3: Hair profile','The hair profile records texture, density, length and customer preferences.'],
   ['Stage 4: Hairstyle recommendations','The professional reviews ranked hairstyle options with practical suitability details.'],
   ['Stage 5: Consultation summary','The process ends with a clear summary to share for discussion and next steps.'],
   ['What the experience can—and cannot—do','The experience can help organize considerations and surface styles to explore. It cannot promise a particular result, replace professional judgement or account for every detail of a real-life cut. Results and preferences are personal; the final choice remains yours.'],
   ['Where to learn more','Our guides explain style terminology, hair characteristics and consultation preparation in more detail. Understanding those topics makes it easier to interpret suggestions and talk about what you want.']
  ],
  cards:[['Face shapes & hair','Learn about the characteristics considered.','/face-shapes-and-hair/'],['Salon & barber knowledge','Put ideas into a practical consultation.','/salon-and-barber-knowledge/']],
  cta:'Try the TajiKraft consultation when you are ready to explore your options.',
  ctaLink:'product'
 },
 {
  path:'/about/',
  nav:'About',
  title:'About TajiKraft Knowledge: Hairstyle Education',
  description:'Learn what TajiKraft Knowledge covers and how its hairstyle guidance approaches styles, hair characteristics and salon conversations.',
  eyebrow:'Our point of view',
  h1:'Personal style deserves a more thoughtful conversation.',
  intro:'TajiKraft Knowledge offers practical context for comparing hairstyle ideas and discussing them with a salon or barber professional.',
  image:'about.mission',
  imageLabel:'TajiKraft Knowledge editorial image placeholder',
  blocks:[
   ['A reference needs context','A photo can show a shape you like without showing how it will behave with your hair or fit your routine. These guides offer terms and questions to help turn that inspiration into a practical conversation.'],
   ['What TajiKraft Knowledge covers','This publication explains hairstyle terminology, hair characteristics and salon or barber consultations. Its aim is to help readers compare options and communicate preferences without treating a category or recommendation as a rule.']
  ],
  cards:[['Explore how TajiKraft works','See the five stages of the consultation.','/how-tajikraft-works/'],['Read the style guides','Build vocabulary for your next hairstyle.','/hairstyle-guides/']],
  cta:'Explore the TajiKraft consultation experience.',
  ctaLink:'product'
 }
];

const editorialAdditions = {
  '/': [
    ['How can I compare two hairstyle ideas?', 'Compare the details rather than relying on a style name. For example, waves describe a pattern across the top while a taper describes the outline at the sides and neckline, so the two can be combined. Ask what changes between references: top length, shape, finish or the amount of daily styling.'],
    ['Which guide should I use first?', 'Use the hairstyle guide to decode style names and upkeep, the face-shape guide to think about proportions without fixed rules, and the salon guide to prepare what you want to say. Each is useful on its own; together they take you from comparing looks to explaining your preferences.']
  ],
  '/hairstyle-guides/': [
    ['How is a taper different from a fade?', 'A taper usually concentrates the gradual shortening around the sideburns and neckline, leaving more length across the sides. A fade commonly blends shorter hair farther up the sides and back. The terms overlap in everyday barbering, and “low”, “mid” or “high” can mean slightly different placements, so use a reference and point to where you want the transition.'],
    ['How do texture, density and current length affect the choice?', 'Treat these as interacting factors, not a pass-or-fail test. Texture affects the visible pattern and how hair sits; density affects apparent fullness and section size; current length limits the shapes or methods that can be started now. For 360 waves, discuss how your pattern, density and working length affect the definition you want. A taper can be paired with different top styles, while texture, density, side length, hairline and growth affect how its blend reads. For short coils, coil pattern, density, length and any shrinkage shape the silhouette. For two-strand twists, texture and density affect how sections sit, while length and section size affect how they hang. For locs, texture, density, starting length, sectioning and method affect the initial shape. Bring references that show the finish you want and ask a professional familiar with the technique to assess your current hair.'],
    ['How does maintenance vary by style?', 'Results and upkeep vary with individual hair characteristics, technique and desired finish; no style name sets a universal schedule. Maintaining a 360-wave pattern often involves regular brushing. A taper’s outline changes as hair grows, so refresh timing depends on how sharp you want it. Coil definition and two-strand twists need routines suited to their technique and finish; temporary twists are different from twists used to start locs. Loc maintenance varies with the starting method and stage. Ask what you would do between appointments, what the chosen finish involves and how your hair may change that routine.'],
    ['What should I ask my barber or stylist?', 'Try: “I like this outline and the length on top, but I want the blend to start low. What can you achieve with my current length, and what would I need to maintain at home?” Point to the exact details in your references, mention what you want to avoid and agree on the shape before the cut starts.']
  ],
  '/face-shapes-and-hair/': [
    ['How can proportions guide a choice without dictating it?', 'Use a feature as a preference to discuss, not a face-shape-to-style rule. If you would like more height, ask whether extra volume on top is practical for your hair and routine. If you prefer a softer outline around the jaw, compare leaving some length or movement near the sides rather than choosing a tighter outline. If you want more or less forehead visible, discuss how a part or fringe might work with your hairline and texture. These are options to compare, not guaranteed effects or prescriptions for a category.'],
    ['What does this look like in a real choice?', 'Suppose you like a short tapered style with coils on top. The top length and the way your hair forms coils affect the visible shape; density influences how full it appears, while taper height changes the outline. You can consider facial proportions when deciding which outline you prefer, but comfort, styling time and personal taste remain equally valid parts of the decision.']
  ],
  '/salon-and-barber-knowledge/': [
    ['What if the reference is unsuitable or impractical?', 'Ask which part is difficult to recreate and why, then discuss alternatives rather than treating the whole idea as impossible. For example: “If this blend height will not work with my current growth, could we keep the top length and use a softer outline?” Say which detail matters most to you, and ask what the alternative would require day to day.']
  ],
  '/how-tajikraft-works/': [
    ['How should you use the ranked options?', 'Treat the ranking and suitability details as material for discussion, not a guarantee or instruction. Compare an option with the customer’s stated preferences and hair profile, then use the consultation summary to support next steps with the professional. The public overview does not establish that a recommendation predicts an exact finished result.']
  ],
  '/about/': [
    ['What this guidance does not claim', 'These pages offer general educational context, not a universal formula for choosing a hairstyle or a promise about a particular result. Personal preferences and the advice of a qualified professional remain important. TajiKraft Knowledge does not present face-shape categories as scientific rules.']
  ]
};

for (const page of pages) {
  page.blocks.push(...editorialAdditions[page.path]);
}
const css = `@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');\n:root{--espresso:#241812;--coffee:#3b2920;--gold:#b8904b;--gold-light:#d5b575;--alabaster:#f7f4ee;--paper:#fffdf9;--ink:#2c2621;--muted:#70675e;--line:#e7dfd3;--serif:'Playfair Display',Georgia,serif;--sans:'DM Sans',Arial,sans-serif}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--alabaster);color:var(--ink);font:16px/1.7 var(--sans)}a{color:inherit}a:focus-visible,button:focus-visible{outline:3px solid var(--gold);outline-offset:3px}.skip{position:absolute;left:-10000px;top:1rem;background:var(--paper);padding:.7rem 1rem;z-index:5}.skip:focus{left:1rem}.topline{height:5px;background:linear-gradient(90deg,var(--gold),#e1c992,var(--gold))}.header{position:sticky;top:0;z-index:3;background:rgba(247,244,238,.96);border-bottom:1px solid var(--line);backdrop-filter:blur(12px)}.nav{max-width:1200px;margin:auto;padding:1rem 1.5rem;display:flex;align-items:center;justify-content:space-between;gap:1.5rem}.brand{text-decoration:none;display:flex;align-items:center;gap:.75rem}.mark{width:38px;height:38px;border:1px solid var(--gold);border-radius:50%;display:grid;place-items:center;color:var(--gold);font:600 20px var(--serif)}.brand-name{font:600 17px var(--serif);letter-spacing:.02em}.brand-sub{display:block;font:10px var(--sans);letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}.links{display:flex;gap:1.25rem;align-items:center;flex-wrap:wrap}.links a{font-size:12px;text-decoration:none;color:var(--muted)}.links a:hover,.links a[aria-current=page]{color:var(--espresso)}.links a[aria-current=page]{text-decoration:underline;text-decoration-color:var(--gold);text-underline-offset:7px}.wrap{max-width:1120px;margin:auto;padding:0 1.5rem}.hero{padding:6rem 0 4rem;display:grid;grid-template-columns:1.05fr .95fr;gap:4rem;align-items:center}.eyebrow,.kicker{color:#8b6931;text-transform:uppercase;letter-spacing:.2em;font-size:10px;font-weight:700}.hero h1{font:500 clamp(42px,6vw,76px)/1.05 var(--serif);letter-spacing:-.04em;margin:.9rem 0 1.25rem;max-width:700px}.hero .intro{font-size:18px;color:var(--muted);max-width:610px}.hero-img{position:relative;min-height:410px}.img-placeholder{height:100%;min-height:340px;display:grid;place-items:center;text-align:center;padding:2rem;background:radial-gradient(ellipse at 70% 20%,#e9ddc5 0,transparent 35%),linear-gradient(140deg,#dfd2ba,#f1ece3 48%,#d7c3a0);border:1px solid #d7c9af;position:relative;overflow:hidden}.img-placeholder:before{content:'';position:absolute;inset:7%;border:1px solid rgba(119,87,43,.24)}.img-placeholder:after{content:'TK';position:absolute;right:10%;bottom:-.3em;color:rgba(69,47,25,.07);font:700 clamp(120px,25vw,260px)/1 var(--serif)}.img-placeholder span{position:relative;z-index:1;max-width:260px;color:#65543d;font:500 18px/1.5 var(--serif)}.img-placeholder small{display:block;font:10px var(--sans);letter-spacing:.16em;text-transform:uppercase;color:#806b49;margin-top:.8rem}.img-placeholder img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.page-hero{padding:4.5rem 0 2.5rem;max-width:850px}.page-hero h1{font:500 clamp(42px,6vw,66px)/1.08 var(--serif);letter-spacing:-.035em;margin:.7rem 0 1rem}.page-hero .intro{color:var(--muted);font-size:18px;max-width:760px}.crumb{font-size:12px;color:var(--muted);margin-bottom:1.8rem}.crumb a{text-decoration:none}.content-grid{display:grid;grid-template-columns:minmax(0,720px) 260px;gap:5rem;align-items:start;padding-bottom:5rem}.article section{padding:1.6rem 0;border-top:1px solid var(--line)}.article h2{font:500 30px/1.2 var(--serif);margin:0 0 .7rem}.article p{margin:.4rem 0;color:#514940}.side{position:sticky;top:100px;padding:1.5rem;background:var(--paper);border:1px solid var(--line)}.side h2{font:500 21px var(--serif);margin:0 0 .8rem}.side a{display:block;font-size:13px;padding:.55rem 0;border-bottom:1px solid var(--line);text-decoration:none}.section-head{display:flex;align-items:end;justify-content:space-between;gap:2rem;margin-bottom:1.5rem}.section-head h2{font:500 36px var(--serif);margin:0}.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin:2rem 0 5rem}.card{background:var(--paper);border:1px solid var(--line);padding:1.5rem;min-height:175px;display:flex;flex-direction:column;align-items:start}.card .num{font:italic 20px var(--serif);color:var(--gold)}.card h3{font:500 22px var(--serif);margin:.8rem 0 .3rem}.card p{font-size:13px;color:var(--muted);margin:0 0 1rem}.card a{margin-top:auto;color:#76551f;font-size:12px;font-weight:700;text-decoration:none}.feature-band{background:var(--espresso);color:var(--alabaster);padding:4rem 0;margin:1rem 0 0}.feature-inner{display:grid;grid-template-columns:1fr auto;gap:2rem;align-items:center}.feature-band h2{font:500 36px/1.2 var(--serif);margin:0 0 .6rem}.feature-band p{margin:0;color:#d2c7bb;max-width:700px}.button{display:inline-block;padding:.9rem 1.25rem;background:var(--gold-light);color:var(--espresso);text-decoration:none;font-size:12px;font-weight:700;letter-spacing:.04em}.button:hover{background:#ead29c}.home-topics{padding:2rem 0}.footer{background:#1c130f;color:#e5ddd2;padding:2.5rem 0}.footer-inner{display:flex;justify-content:space-between;gap:2rem;align-items:center}.footer p{font-size:12px;color:#b7aa9a;margin:.4rem 0}.footer a{font-size:12px;color:#e5ddd2}.footer-links{display:flex;gap:1rem;flex-wrap:wrap}.footer-note{border-top:1px solid #47382f;padding-top:1rem;margin-top:1.5rem;color:#a99987;font-size:11px}.error{padding:8rem 0;text-align:center}.error h1{font:52px var(--serif)}@media(max-width:800px){.nav{align-items:flex-start;flex-direction:column;gap:.8rem}.links{gap:.55rem 1rem}.hero{grid-template-columns:1fr;padding:4rem 0 2rem;gap:2rem}.hero-img{min-height:300px}.content-grid{grid-template-columns:1fr;gap:1rem}.side{position:static;order:-1}.cards{grid-template-columns:1fr 1fr}.feature-inner{grid-template-columns:1fr}.page-hero{padding-top:3rem}}@media(max-width:540px){.wrap{padding:0 1.1rem}.brand-name{font-size:16px}.links a{font-size:11px}.hero h1{font-size:46px}.page-hero h1{font-size:43px}.cards{grid-template-columns:1fr}.img-placeholder{min-height:280px}.footer-inner{align-items:flex-start;flex-direction:column}}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{animation:none!important;transition:none!important}}`;
fs.writeFileSync(path.join(out,'styles.css'),css);
fs.mkdirSync(path.join(out,'assets'),{recursive:true});fs.copyFileSync(path.join(root,'src/components/navigation-controller.js'),path.join(out,'assets/navigation.js'));fs.copyFileSync(path.join(root,'src/components/navigation.css'),path.join(out,'navigation.css'));
fs.copyFileSync(path.join(root,'public/favicon.svg'),path.join(out,'favicon.svg'));
fs.mkdirSync(path.join(out,'hairstyle-guides'),{recursive:true});fs.mkdirSync(path.join(out,'face-shapes-and-hair'),{recursive:true});fs.mkdirSync(path.join(out,'salon-and-barber-knowledge'),{recursive:true});fs.mkdirSync(path.join(out,'how-tajikraft-works'),{recursive:true});fs.mkdirSync(path.join(out,'about'),{recursive:true});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const analytics = `<script async src="https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(siteConfig.ga4MeasurementId)}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${siteConfig.ga4MeasurementId}');document.addEventListener('click',function(event){if(!(event.target instanceof Element))return;const link=event.target.closest('a');if(link&&link.href===${JSON.stringify(site.productUrl).replace(/</g, '\\u003c')})gtag('event','consultation_app_click',{link_url:link.href});});</script>`;
function getImage(key, label, eager = false) {
  const image = images[key] || { url: '', alt: label };
  if (!image.url) {
    return `<div class="img-placeholder" role="img" aria-label="${esc(image.alt)}"><span>${esc(label)}<small>Image placeholder</small></span></div>`;
  }

  const priority = eager ? ' fetchpriority="high"' : '';
  return `<div class="img-placeholder"><img src="${esc(image.url)}" alt="${esc(image.alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"${priority}></div>`;
}

function renderBlocks(blocks) {
  return blocks.map(([heading, content], index) => `<section id="section-${index + 1}"><h2>${esc(heading)}</h2><p>${esc(content)}</p></section>`).join('');
}

function cards(items) {
  return `<div class="cards">${items.map(([title, description, href], index) => `<article class="card"><span class="num">0${index + 1}</span><h3>${esc(title)}</h3><p>${esc(description)}</p><a href="${esc(href)}">Read ${esc(title)} →</a></article>`).join('')}</div>`;
}

function structured(page, url) {
  if (!site.url) return '';

  const organizationId = `${site.url}/#organization`;
  const websiteId = `${site.url}/#website`;
  const graph = [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: site.name,
      url: `${site.url}/`,
      description: site.description,
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${site.url}/`,
      name: site.name,
      publisher: { '@id': organizationId },
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': websiteId },
      publisher: { '@id': organizationId },
    },
  ];

  if (page.path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: page.nav, item: url },
      ],
    });
  }

  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
}

for (const page of pages) {
  const url = site.url ? `${site.url}${page.path === '/' ? '/' : page.path}` : '';
  const imageUrl = images[page.image]?.url || '';
  const canonical = url ? `<link rel="canonical" href="${esc(url)}">` : '';
  const openGraphUrl = url ? `<meta property="og:url" content="${esc(url)}">` : '';
  const socialImage = imageUrl
    ? `<meta property="og:image" content="${esc(imageUrl)}"><meta property="og:image:alt" content="${esc(images[page.image].alt)}">`
    : '';
  const twitterImage = imageUrl ? `<meta name="twitter:image" content="${esc(imageUrl)}">` : '';
  const cta = page.ctaLink === 'product'
    ? `<a class="button" href="${esc(site.productUrl)}" rel="external">Visit the TajiKraft consultation</a>`
    : `<a class="button" href="${esc(page.ctaLink)}">Read how TajiKraft works</a>`;

  let body;
  if (page.path === '/') {
    body = `${renderHeader(page, pages)}<main id="main"><div class="wrap"><section class="hero"><div><div class="eyebrow">${esc(page.eyebrow)}</div><h1>${esc(page.h1)}</h1><p class="intro">${esc(page.intro)}</p><a class="button" href="/hairstyle-guides/">Explore the hairstyle guides</a></div><div class="hero-img">${getImage(page.image, page.imageLabel, true)}</div></section><section class="home-topics"><div class="section-head"><div><div class="kicker">A considered starting point</div><h2>Knowledge for every part of the choice</h2></div></div>${cards(page.cards)}</section><section class="article">${renderBlocks(page.blocks)}</section></div><section class="feature-band"><div class="wrap feature-inner"><div><h2>Bring your ideas into focus.</h2><p>${esc(page.cta)}</p></div>${cta}</div></section></main>`;
  } else {
    const breadcrumb = `<nav class="crumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">${esc(page.nav)}</li></ol></nav>`;
    body = `${renderHeader(page, pages)}<main id="main"><div class="wrap"><header class="page-hero">${breadcrumb}<div class="eyebrow">${esc(page.eyebrow)}</div><h1>${esc(page.h1)}</h1><p class="intro">${esc(page.intro)}</p></header><div class="content-grid"><article class="article">${getImage(page.image, page.imageLabel)}${renderBlocks(page.blocks)}<section><h2>Where to go next</h2>${cards(page.cards)}</section></article><aside class="side"><h2>In this guide</h2>${page.blocks.map((block, index) => `<a href="#section-${index + 1}">${esc(block[0])}</a>`).join('')}<a href="/">Back to the Knowledge home</a></aside></div></div><section class="feature-band"><div class="wrap feature-inner"><div><h2>Explore with context.</h2><p>${esc(page.cta)}</p></div>${cta}</div></section></main>`;
  }

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="google-site-verification" content="2OT8wJQHTdCYKLRfG890_jrEthCFXdEKrvr4Uq1a348" /><meta name="msvalidate.01" content="83B49BA60F7641D051FB2B59BB7D0AAF" /><title>${esc(page.title)}</title><meta name="description" content="${esc(page.description)}"><meta name="theme-color" content="#241812"><link rel="icon" type="image/svg+xml" href="/favicon.svg">${canonical}<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(site.name)}"><meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.description)}">${openGraphUrl}${socialImage}<meta name="twitter:card" content="${imageUrl ? 'summary_large_image' : 'summary'}"><meta name="twitter:title" content="${esc(page.title)}"><meta name="twitter:description" content="${esc(page.description)}">${twitterImage}${analytics}<link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/navigation.css">${structured(page, url)}</head><body>${body}${renderFooter(page, pages, site.productUrl)}<script src="/assets/navigation.js" defer></script></body></html>`;
  const destination = page.path === '/' ? path.join(out, 'index.html') : path.join(out, page.path.slice(1), 'index.html');
  fs.writeFileSync(destination, html);
}

const notFound = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page not found | TajiKraft Knowledge</title><meta name="robots" content="noindex"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/navigation.css"></head><body><main class="wrap error"><div class="eyebrow">TajiKraft Knowledge</div><h1>This page isn’t in the guide.</h1><p>Try a primary destination below.</p><nav class="footer-links" aria-label="Primary navigation">${pages.map(page => `<a href="${esc(page.path)}">${esc(page.nav)}</a>`).join('')}</nav></main></body></html>`;
fs.writeFileSync(path.join(out, '404.html'), notFound);
fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n${site.url ? `Sitemap: ${site.url}/sitemap.xml\n` : ''}`);

if (site.url) {
  const urls = pages.map(page => `<url><loc>${esc(`${site.url}${page.path === '/' ? '/' : page.path}`)}</loc></url>`).join('');
  fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
} else {
  console.warn('SITE_URL is unset; omitting canonical URLs, og:url, structured data and sitemap.xml. Configure the verified production origin before deployment.');
}

console.log(`Built ${pages.length} prerendered pages into dist${site.url ? ' with sitemap.xml' : ''}.`);
