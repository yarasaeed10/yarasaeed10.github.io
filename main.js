(() => {
const T = {
  en: {
    brand: 'Yara Al-Malki', mono: 'Y',
    nav_work: 'Work', nav_approach: 'Approach', nav_about: 'About', nav_certs: 'Certificates', nav_contact: 'Contact', cta_contact: "Let's talk",
    hello: "Hello, I'm", first: 'Yara', last: 'Al-Malki',
    role_pre: 'Generative AI student —', roles: ['building RAG systems', 'turning slides into lessons', 'designing in Figma', 'shipping real tools'],
    lead: 'I turn everyday problems into simple AI tools — from the data and the model all the way to the screen people actually use.',
    cta_work: 'See my work', avail: 'Open to Generative AI internships',
    stats: [['4', 'Projects'], ['8', 'Certificates'], ['1', 'Hackathon'], ['2027', 'Expected graduation']],
    work_eyebrow: 'Selected work', work_title: 'Things I built', work_intro: 'From hackathon ideas to university team projects — each one started from a real problem.',
    ap_eyebrow: 'Approach', ap_title: 'How I work', ap_intro: 'Every step comes with a project where I actually did it.',
    ab_eyebrow: 'About', ab_title: 'A little about me',
    ab_big: "I'm Yara — a Generative AI student at Prince Musaid bin Abdulrahman University, based in Jeddah.",
    ab_p1: "I love ideas that start from a real problem — mine, or my city's — and I like to understand every part of what I build: the data, the model and the interface.",
    ab_p2: 'I learn best by building, so most of what I know comes from hackathons and team projects. Right now I’m developing Maeen and looking for a Generative AI internship.',
    ce_eyebrow: 'Achievements', ce_title: 'Certificates', ce_intro: 'Tap any certificate to view it in full.',
    co_eyebrow: 'Contact', co_t1: 'From a simple idea', co_t2: 'to a smart tool.', co_p: 'Have an internship, a project or a hackathon in mind? I’d love to hear from you.', co_btn: 'Email me',
    foot: '© 2026 Yara Saeed Al-Malki', foot2: 'Jeddah, Saudi Arabia',
    platform: 'Platform', type: 'Type', myrole: 'My role', view: 'View certificate', dev: 'In development', soon: 'Team project',
  },
  ar: {
    brand: 'يارا المالكي', mono: 'ي',
    nav_work: 'أعمالي', nav_approach: 'طريقتي', nav_about: 'عني', nav_certs: 'شهاداتي', nav_contact: 'تواصل', cta_contact: 'تواصل معي',
    hello: 'أهلًا، أنا', first: 'يارا', last: 'المالكي',
    role_pre: 'طالبة ذكاء اصطناعي توليدي —', roles: ['أبني أنظمة RAG', 'أحوّل السلايدات لدروس', 'أصمم في Figma', 'أطلق أدوات حقيقية'],
    lead: 'أحوّل المشاكل اليومية اللي تزعجنا لأدوات ذكاء اصطناعي بسيطة، من البيانات والنموذج لين الشاشة اللي يستخدمها الناس فعلًا.',
    cta_work: 'شوف أعمالي', avail: 'متاحة لفرص التدريب في الذكاء الاصطناعي التوليدي',
    stats: [['4', 'مشاريع'], ['8', 'شهادات'], ['1', 'هاكاثون'], ['2027', 'تخرّج متوقع']],
    work_eyebrow: 'مختارات', work_title: 'أشياء بنيتها', work_intro: 'من أفكار الهاكاثون لمشاريع الجامعة الجماعية، وكل واحد بدأ من مشكلة حقيقية.',
    ap_eyebrow: 'طريقتي', ap_title: 'كيف أشتغل', ap_intro: 'كل خطوة معها مشروع طبّقتها فيه.',
    ab_eyebrow: 'عني', ab_title: 'شوي عني',
    ab_big: 'أنا يارا، طالبة ذكاء اصطناعي توليدي في جامعة الأمير مساعد بن عبدالرحمن، وساكنة في جدة.',
    ab_p1: 'أحب الأفكار اللي تبدأ من مشكلة حقيقية، سواء كانت مشكلتي أو مشكلة مدينتي، وأحب أفهم كل جزء أبنيه: البيانات والنموذج والواجهة.',
    ab_p2: 'أتعلّم أكثر شي لما أبني بنفسي، عشان كذا أغلب اللي أعرفه جاني من الهاكاثونات والمشاريع الجماعية. وحاليًا أطوّر مَعين وأدوّر على فرصة تدريب في الذكاء الاصطناعي التوليدي.',
    ce_eyebrow: 'إنجازاتي', ce_title: 'شهاداتي', ce_intro: 'اضغط على أي شهادة عشان تشوفها كاملة.',
    co_eyebrow: 'تواصل', co_t1: 'من فكرة بسيطة،', co_t2: 'لأداة ذكية.', co_p: 'عندك فرصة تدريب أو مشروع أو هاكاثون؟ يسعدني أسمع منك.', co_btn: 'راسلني',
    foot: '© 2026 يارا سعيد المالكي', foot2: 'جدة، السعودية',
    platform: 'المنصة', type: 'النوع', myrole: 'دوري', view: 'عرض الشهادة', dev: 'قيد التطوير', soon: 'مشروع جماعي',
  }
};

const TOOLS = ['LangChain', 'RAG', 'Chroma', 'OpenAI API', 'Hugging Face', 'Python', 'Streamlit', 'Laravel', 'SQLite', 'Figma', 'Lovable', 'Git & GitHub', 'Google Colab', 'Prompt Engineering'];

const PROJECTS = [
  { id: 'maeen', wide: true, dev: true, link: 'https://maeen-stepwise-study-buddy.lovable.app', stack: ['LLM API', 'Lovable', 'Prompting'],
    en: { name: 'Maeen', sub: 'A study buddy for lecture slides', desc: 'Upload your slides and Maeen explains them part by part, in simple dialect with real-life examples — then asks you a question before moving on. Built at the Namkn AI Hackathon, and I’m developing it further now.', meta: [['Platform', 'Web app'], ['Type', 'Namkn AI Hackathon 2026'], ['My role', 'Idea & builder']], cta: 'Try Maeen' },
    ar: { name: 'مَعين', sub: 'رفيق مذاكرة لشرائح المحاضرات', desc: 'ترفع شرائح محاضرتك، ومَعين يشرحها لك جزء جزء باللهجة البسيطة وبأمثلة من الحياة، وبعد كل جزء يسألك سؤال قبل ما يكمّل. بنيته في هاكاثون نمكّن، وجالسة أطوّره الحين.', meta: [['المنصة', 'تطبيق ويب'], ['النوع', 'هاكاثون نمكّن 2026'], ['دوري', 'صاحبة الفكرة والبناء']], cta: 'جرّب مَعين' } },
  { id: 'rest', wide: true, link: 'https://github.com/yarasaeed10/smart-restaurant-recommender', stack: ['LangChain', 'Chroma', 'OpenAI', 'Streamlit'],
    en: { name: 'Smart Restaurant Recommender', sub: 'RAG-powered recommendations', desc: 'A team of five built a LangChain system that recommends restaurants from natural-language requests. I owned the data side: the dataset, embeddings, the Chroma vector store and the retriever.', meta: [['Platform', 'Streamlit app'], ['Type', 'University · team of 5'], ['My role', 'Data & retrieval']], cta: 'View on GitHub' },
    ar: { name: 'نظام ترشيح المطاعم الذكي', sub: 'ترشيحات مبنية على RAG', desc: 'بنينا كفريق من خمس طالبات نظام بـ LangChain يرشّح المطاعم من طلبات مكتوبة بلغة طبيعية. كنت مسؤولة عن جهة البيانات: الداتا، والـ Embeddings، وقاعدة Chroma، والـ Retriever.', meta: [['المنصة', 'تطبيق Streamlit'], ['النوع', 'مشروع جامعي · فريق من 5'], ['دوري', 'البيانات والاسترجاع']], cta: 'شوفه على GitHub' } },
  { id: 'sent', stack: ['Hugging Face', 'Transformers', 'Colab'], icon: 'smile', color: '#3DDC97',
    en: { name: 'Service Reviews Sentiment Analyzer', sub: 'University · Hugging Face', desc: 'Classifies customer reviews of services by sentiment using pretrained transformer models. Team project.' },
    ar: { name: 'محلل مشاعر تقييمات الخدمات', sub: 'مشروع جامعي · Hugging Face', desc: 'يصنّف تقييمات العملاء للخدمات حسب المشاعر باستخدام نماذج Transformers جاهزة. مشروع جماعي.' } },
  { id: 'last', link: 'https://lastcall-donut.lovable.app', stack: ['Figma', 'Lovable', 'UI/UX'], icon: 'pen', color: '#F2B35A',
    en: { name: 'LAST CALL', sub: 'UI/UX · Team', desc: 'A team product designed in Figma and then built on Lovable — it earned me the Tarmiz UI/UX certificate.', cta: 'Visit the site' },
    ar: { name: 'LAST CALL', sub: 'تجربة المستخدم · فريق', desc: 'صممناه في Figma وبعدين بنيناه على Lovable، وعليه أخذت شهادة ترميز في تجربة المستخدم.', cta: 'زور الموقع' } },
];

const STEPS = {
  en: [['Start from a real problem', 'I begin with something that actually bothers people — often me first.', 'Two study struggles became an app', 'Maeen'], ['Design before code', 'I sketch the flow and screens first, so building has a clear target.', 'Figma first, then built', 'LAST CALL'], ['Own my part of the team', 'In a team, I take a clear piece and make it solid for everyone else.', 'Data & retrieval, end to end', 'Restaurant Recommender'], ['Ship it so people can try it', 'An idea counts once it’s live and someone can actually use it.', 'Live — and still growing', 'Maeen']],
  ar: [['أبدأ من مشكلة حقيقية', 'أبدأ بشي يزعج الناس فعلًا، وغالبًا يزعجني أنا قبلهم.', 'مشكلتين في المذاكرة صارت تطبيق', 'مَعين'], ['أصمم قبل ما أبرمج', 'أرسم المسار والشاشات أول، عشان يكون البناء واضح الهدف.', 'Figma أول، بعدين البناء', 'LAST CALL'], ['أتقن جزئي في الفريق', 'في الفريق آخذ جزء واضح وأخليه متين لباقي الفريق.', 'البيانات والاسترجاع كاملة', 'نظام ترشيح المطاعم'], ['أطلقه عشان الناس تجربه', 'الفكرة تحسب لما تكون شغّالة وأحد يقدر يستخدمها.', 'شغّال، ولسا يكبر', 'مَعين']]
};

const TIMELINE = {
  en: [['2025', 'Started the Generative AI Diploma', 'Applied College, Prince Musaid bin Abdulrahman University'], ['Jan 2026', 'IBM SkillsBuild learning plan', 'With EYouth — AI agents, LLMs and chatbots'], ['Mar 2026', 'Building Agentic AI Systems', 'SDAIA'], ['2026', 'AWS Certified AI Practitioner path', 'Saudi Digital Academy · AWS'], ['2026', 'Restaurant Recommender & Sentiment Analyzer', 'University team projects'], ['Nov 2026', 'Designed LAST CALL', 'Tarmiz UI/UX program'], ['Dec 2026', 'Built Maeen at the Namkn AI Hackathon', 'Joined the Student Confederation Council (SCC)']],
  ar: [['2025', 'بدأت دبلوم الذكاء الاصطناعي التوليدي', 'الكلية التطبيقية، جامعة الأمير مساعد بن عبدالرحمن'], ['يناير 2026', 'خطة تعلّم IBM SkillsBuild', 'مع EYouth — الوكلاء والنماذج اللغوية وروبوتات المحادثة'], ['مارس 2026', 'بناء أنظمة وكلاء الذكاء الاصطناعي', 'سدايا'], ['2026', 'مسار AWS Certified AI Practitioner', 'الأكاديمية السعودية الرقمية · AWS'], ['2026', 'نظام ترشيح المطاعم ومحلل المشاعر', 'مشاريع جامعية جماعية'], ['نوفمبر 2026', 'صممت LAST CALL', 'برنامج ترميز لتجربة المستخدم'], ['ديسمبر 2026', 'بنيت مَعين في هاكاثون نمكّن', 'وانضميت للمجلس الطلابي الاتحادي (SCC)']]
};

const CERTS = [
  { img: 'sdaia', en: ['Building Agentic AI Systems', 'SDAIA', 'Certificate of Attendance · Mar 2026'], ar: ['بناء أنظمة وكلاء الذكاء الاصطناعي', 'سدايا', 'شهادة حضور · مارس 2026'] },
  { img: 'aws', en: ['AWS Certified AI Practitioner — Learning Path', 'MCIT · Saudi Digital Academy · AWS', 'Certificate of Completion'], ar: ['مسار AWS Certified AI Practitioner', 'وزارة الاتصالات · الأكاديمية السعودية الرقمية · AWS', 'شهادة إتمام مسار تعليمي'] },
  { img: 'ibm', en: ['IBM SkillsBuild — EYouth Learning Plan', 'IBM · EYouth', 'Completion Certificate · Jan 2026'], ar: ['IBM SkillsBuild — خطة تعلّم EYouth', 'IBM · EYouth', 'شهادة إتمام · يناير 2026'] },
  { img: 'namkn', en: ['Namkn AI Hackathon', 'Namkn', '6-day intensive · Dec 2026'], ar: ['هاكاثون نمكّن للذكاء الاصطناعي', 'نُمكّن', '6 أيام مكثّفة · ديسمبر 2026'] },
  { img: 'tarmiz', en: ['Introduction to UI/UX Design', 'Tarmiz Association', '16 hours · Nov 2026'], ar: ['مدخل إلى تصميم واجهات وتجربة المستخدم', 'جمعية ترميز', '16 ساعة · نوفمبر 2026'] },
  { img: 'eng2', en: ['English Language — Level 2', 'Jawda Plus Institute · TVTC', '40 training hours'], ar: ['اللغة الإنجليزية — المستوى الثاني', 'معهد جودة بلس · التدريب التقني والمهني', '40 ساعة تدريبية'] },
  { img: 'eng3', en: ['English Language — Level 3', 'Jawda Plus Institute · TVTC', '40 training hours'], ar: ['اللغة الإنجليزية — المستوى الثالث', 'معهد جودة بلس · التدريب التقني والمهني', '40 ساعة تدريبية'] },
  { img: 'efa', en: ['English For All', 'English Academies', 'Certificate of Participation · 6 months'], ar: ['برنامج English For All', 'English Academies', 'شهادة مشاركة · 6 شهور'] },
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let lang = 'en';
try { const saved = localStorage.getItem('lang'); if (saved === 'ar' || saved === 'en') lang = saved; else if ((navigator.language || '').startsWith('ar')) lang = 'ar'; } catch (e) {}

const ICONS = {
  smile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="9"/><path d="M8 14.5c1 1.4 2.3 2 4 2s3-.6 4-2"/><circle cx="9" cy="10" r=".8" fill="currentColor"/><circle cx="15" cy="10" r=".8" fill="currentColor"/></svg>',
  pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="2"/></svg>'
};
const arrow = '<svg class="arrow" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

function visual(p, L) {
  if (p.id === 'maeen') {
    const t = L === 'ar' ? ['الجزء 2 من 5', 'خلّنا نفهمها ببساطة…', 'مثال من الحياة', 'سؤال سريع قبل ما نكمّل؟', 'أ', 'ب'] : ['الجزء 2 من 5', 'خلّنا نفهمها ببساطة…', 'مثال من الحياة', 'سؤال سريع قبل ما نكمّل؟', 'أ', 'ب'];
    return `<div class="phone" aria-hidden="true"><div class="screen"><div class="top"><b>مَعين</b><span>${t[0]}</span></div><div class="bar"><i class="on"></i><i class="on"></i><i></i><i></i><i></i></div><div class="bubble">${t[1]}<div class="sk" style="width:90%"></div><div class="sk" style="width:70%"></div><div class="sk" style="width:80%"></div></div><div class="bubble ex"><b style="color:#C2521C">${t[2]}</b><div class="sk" style="width:85%;background:#F3D3B8"></div><div class="sk" style="width:60%;background:#F3D3B8"></div></div><div class="bubble q">${t[3]}</div><div class="opts"><span>الخيار ${t[4]}</span><span class="pick">الخيار ${t[5]}</span></div></div></div>`;
  }
  if (p.id === 'rest') {
    const q = L === 'ar' ? 'أبغى مطعم هادي للعائلة في جدة' : 'A quiet family restaurant in Jeddah';
    return `<div class="search" aria-hidden="true" dir="${L === 'ar' ? 'rtl' : 'ltr'}"><div class="chrome"><i></i><i></i><i></i></div><div class="in"><span class="q" data-q="${esc(q)}"></span></div>${['#C2521C', '#D9B26F', '#3DDC97'].map((c, i) => `<div class="res" data-i="${i}"><span class="th" style="background:linear-gradient(135deg,${c},#1a1a24)"></span><span class="ln"><i></i><i></i></span><span class="score">RAG</span></div>`).join('')}<div style="height:14px"></div></div>`;
  }
  return `<div class="icon-visual" aria-hidden="true"><div class="orb" style="color:${p.color};background:radial-gradient(circle,${p.color}22,transparent 70%)">${ICONS[p.icon]}</div></div>`;
}

function render() {
  const t = T[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = lang === 'ar' ? 'يارا المالكي — ذكاء اصطناعي توليدي' : 'Yara Al-Malki — Generative AI';
  $$('[data-i18n]').forEach((el) => { const v = t[el.dataset.i18n]; if (typeof v === 'string') el.textContent = v; });
  $$('.lang button').forEach((b) => { b.classList.toggle('on', b.dataset.lang === lang); b.setAttribute('aria-pressed', b.dataset.lang === lang); });

  $('#stats').innerHTML = t.stats.map(([n, l]) => `<div class="stat"><b class="gold-text" data-count="${n}">${n}</b><span>${esc(l)}</span></div>`).join('');
  $('#track').innerHTML = TOOLS.concat(TOOLS).map((x) => `<span>${esc(x)}</span>`).join('');

  $('#projects').innerHTML = PROJECTS.map((p, i) => {
    const c = p[lang];
    const meta = c.meta ? `<dl class="meta">${c.meta.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : '';
    const link = p.link ? `<a class="link" href="${p.link}" target="_blank" rel="noopener">${esc(c.cta)} ${arrow}</a>` : '';
    return `<article class="card ${p.wide ? 'wide' : ''} reveal" style="--d:${(i % 2) * 0.1}s"><div class="visual">${visual(p, lang)}</div><div class="body"><div class="tag-row">${p.dev ? `<span class="pill dev">${esc(t.dev)}</span>` : ''}${p.wide ? '' : `<span class="pill">${esc(t.soon)}</span>`}</div><h3 class="display">${esc(c.name)}</h3><p class="sub">${esc(c.sub)}</p><p class="desc">${esc(c.desc)}</p><div class="stack">${p.stack.map((s) => `<span>${esc(s)}</span>`).join('')}</div>${meta}${link}</div></article>`;
  }).join('');

  $('#steps').innerHTML = STEPS[lang].map(([h, p, proof, proj], i) => `<div class="step reveal" style="--d:${i * 0.12}s"><div class="n">0${i + 1}</div><h3 class="display">${esc(h)}</h3><p>${esc(p)}</p><a class="proof" href="#work"><b>${esc(proof)}</b><span>✦ ${esc(proj)}</span></a></div>`).join('');
  $('#timeline').innerHTML = TIMELINE[lang].map(([y, b, s]) => `<div class="tl"><div class="yr">${esc(y)}</div><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('');
  $('#certs').innerHTML = CERTS.map((c, i) => { const [ti, by, note] = c[lang]; return `<button type="button" class="cert reveal" style="--d:${(i % 4) * 0.08}s" data-i="${i}"><span class="thumb"><img src="certs/${c.img}.jpg" alt="${esc(ti)}"><span class="view">${esc(t.view)}</span></span><span class="t"><b>${esc(ti)}</b><span>${esc(by)}</span><small>${esc(note)}</small></span></button>`; }).join('');

  bindDynamic();
  observe();
  startTyped();
}

/* reveal */
let io;
function observe() {
  if (io) io.disconnect();
  if (reduce || !('IntersectionObserver' in window)) { $$('.reveal').forEach((e) => e.classList.add('in')); return; }
  io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); if (e.target.id === 'stats') countUp(); if (e.target.querySelector('.search')) runSearch(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((e) => io.observe(e));
}

function countUp() {
  $$('[data-count]').forEach((el) => {
    const end = +el.dataset.count; if (reduce || end > 100) { el.textContent = end; return; }
    let s = null; const dur = 1400;
    const step = (ts) => { s = s || ts; const k = Math.min((ts - s) / dur, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

let searchTimer;
function runSearch(card) {
  const q = card.querySelector('.q'); if (!q) return;
  const text = q.dataset.q; const res = $$('.res', card);
  clearTimeout(searchTimer);
  const loop = () => {
    q.textContent = ''; res.forEach((r) => r.classList.remove('show'));
    let i = 0;
    const type = () => { if (i <= text.length) { q.textContent = text.slice(0, i++); searchTimer = setTimeout(type, 45); } else { res.forEach((r, j) => setTimeout(() => r.classList.add('show'), 300 + j * 250)); searchTimer = setTimeout(loop, 5200); } };
    type();
  };
  if (reduce) { q.textContent = text; res.forEach((r) => r.classList.add('show')); } else loop();
}

let typedTimer;
function startTyped() {
  const el = $('#typed'); const words = T[lang].roles; clearTimeout(typedTimer);
  if (reduce) { el.textContent = words[0]; return; }
  let w = 0, i = 0, del = false;
  const tick = () => {
    const word = words[w];
    el.textContent = word.slice(0, i);
    if (!del && i < word.length) i++; else if (!del) { del = true; typedTimer = setTimeout(tick, 1600); return; } else if (i > 0) i--; else { del = false; w = (w + 1) % words.length; }
    typedTimer = setTimeout(tick, del ? 35 : 70);
  };
  tick();
}

/* lightbox */
let cur = 0;
function openLb(i) { cur = (i + CERTS.length) % CERTS.length; const c = CERTS[cur]; const [ti, by] = c[lang]; $('#lbImg').src = `certs/${c.img}.jpg`; $('#lbImg').alt = ti; $('#lbTitle').textContent = ti; $('#lbBy').textContent = by; $('#lbCount').textContent = `${cur + 1} / ${CERTS.length}`; $('#lb').classList.add('open'); $('#lb').setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; $('#lbClose').focus(); }
function closeLb() { $('#lb').classList.remove('open'); $('#lb').setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; const b = $(`.cert[data-i="${cur}"]`); if (b) b.focus(); }
$('#lbClose').addEventListener('click', closeLb);
$('#lbPrev').addEventListener('click', () => openLb(cur - 1));
$('#lbNext').addEventListener('click', () => openLb(cur + 1));
$('#lb').addEventListener('click', (e) => { if (e.target.id === 'lb') closeLb(); });
document.addEventListener('keydown', (e) => { if (!$('#lb').classList.contains('open')) return; const rtl = lang === 'ar'; if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowRight') openLb(cur + (rtl ? -1 : 1)); if (e.key === 'ArrowLeft') openLb(cur + (rtl ? 1 : -1)); });

function bindDynamic() {
  $$('.cert').forEach((b) => b.addEventListener('click', () => openLb(+b.dataset.i)));
  if (!matchMedia('(hover:hover)').matches || reduce) return;
  $$('.card').forEach((c) => {
    c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top; c.style.setProperty('--mx', x + 'px'); c.style.setProperty('--my', y + 'px'); const rx = ((y / r.height) - .5) * -4, ry = ((x / r.width) - .5) * 4; c.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`; });
    c.addEventListener('pointerleave', () => { c.style.transform = ''; });
  });
}

/* language */
$$('.lang button').forEach((b) => b.addEventListener('click', () => { if (b.dataset.lang === lang) return; lang = b.dataset.lang; try { localStorage.setItem('lang', lang); } catch (e) {} render(); }));

/* menu */
const mm = $('#mobileMenu'), mb = $('#menuBtn');
mb.addEventListener('click', () => { const o = mm.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
$$('#mobileMenu a').forEach((a) => a.addEventListener('click', () => { mm.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); }));

/* scroll effects */
const hdr = $('#hdr'), prog = $('#progress'), topBtn = $('#top-btn');
const secs = ['work', 'approach', 'about', 'certificates', 'contact'];
function onScroll() {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  hdr.classList.toggle('scrolled', y > 30);
  prog.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  topBtn.classList.toggle('show', y > 700);
  let act = '';
  secs.forEach((id) => { const s = document.getElementById(id); if (s && s.getBoundingClientRect().top < innerHeight * 0.4) act = id; });
  $$('.links a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + act));
}
addEventListener('scroll', onScroll, { passive: true });
topBtn.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

/* cursor glow */
const glow = $('#glow');
if (matchMedia('(hover:hover)').matches && !reduce) addEventListener('pointermove', (e) => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; }, { passive: true });

/* star field */
(function stars() {
  const cv = $('#stars'); const ctx = cv.getContext('2d'); let w, h, pts = [], mouse = { x: -999, y: -999 }, raf;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  function size() { w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); const n = Math.min(110, Math.floor(w * h / 14000)); pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() * 1.6 + .4, g: Math.random() < .35 })); }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy); if (d < 120) { p.x += dx / d * .8; p.y += dy / d * .8; }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fillStyle = p.g ? 'rgba(217,178,111,.85)' : 'rgba(244,239,230,.45)'; ctx.fill();
    }
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) { const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 110) { ctx.strokeStyle = `rgba(217,178,111,${.14 * (1 - d / 110)})`; ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); } }
    raf = requestAnimationFrame(draw);
  }
  size(); addEventListener('resize', size);
  cv.parentElement.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  cv.parentElement.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
  if (reduce) { draw(); cancelAnimationFrame(raf); return; }
  new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!raf) draw(); } else { cancelAnimationFrame(raf); raf = 0; } }).observe(cv);
})();

render();
onScroll();
const ready = () => { $('#loader').classList.add('done'); document.body.classList.add('ready'); };
if (reduce) ready(); else addEventListener('load', () => setTimeout(ready, 900));
setTimeout(ready, 3500);
})();
