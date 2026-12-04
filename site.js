/* Conteúdo e renderização do site.
   Edite as listas abaixo e rode `node build.mjs` para gerar o index.html.
   No navegador, este arquivo troca o idioma (EN/PT) e cuida das animações. */
(function (g) {
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t2 = (en, pt) => [en, pt];

const T = {
  en: {
    nNow: 'Now', nProj: 'Projects', nVid: 'Videos', nAbout: 'About', nFollow: 'Follow',
    status: 'Building in public · updated weekly',
    h1: 'Follow what I’m <span>building and learning.</span>',
    lead: 'I’m Thiago, a Software Engineer at CESAR in Manaus, Brazil. Here I log my projects with <b>React, TypeScript and Node.js</b>, the roadmap of what I’m studying and the videos I’m about to publish on YouTube.',
    cta1: 'See the roadmap', cta2: 'Upcoming videos', place: 'Manaus, Brazil',
    nowH: 'What I’m focused on this month.',
    upd: (d) => `Updated ${d} · inspired by <a href="https://nownownow.com/about">/now pages</a>`,
    rmH: 'Where I’m heading, and what’s already behind me.',
    pjH: 'Recent work, with the stack behind each one.',
    vdH: 'Coming soon on YouTube.',
    vdP: 'Behind the scenes of my projects, with React, TypeScript and Node. The channel launches soon.',
    abH: 'Where I come from: four years at CESAR, from the operating system to the browser.',
    stH: 'The languages and tools I use every day.',
    stN: 'Highlighted: what I use the most today.',
    ctH: 'Follow the journey.',
    ctP: 'The code lives on GitHub and the videos are coming to YouTube. I update this page every week.',
    soon: 'soon',
    foot: 'Manaus, Brazil · Computer Engineering, UFAM',
    st: { done: 'done', now: 'now', next: 'later' }, of: (d, n) => `${d} of ${n} done`, feat: 'Featured',
    vs: { script: 'scripting', rec: 'recording', plan: 'planned' },
    locale: 'en-US', menu: 'Sections', lang: 'Language'
  },
  pt: {
    nNow: 'Agora', nProj: 'Projetos', nVid: 'Vídeos', nAbout: 'Sobre', nFollow: 'Acompanhar',
    status: 'Construindo em público · atualizado toda semana',
    h1: 'Acompanhe o que estou <span>construindo e aprendendo.</span>',
    lead: 'Sou o Thiago, Software Engineer no CESAR, em Manaus. Aqui registro meus projetos com <b>React, TypeScript e Node.js</b>, o roadmap do que estou estudando e os vídeos que vou publicar no YouTube.',
    cta1: 'Ver o roadmap', cta2: 'Próximos vídeos', place: 'Manaus, AM',
    nowH: 'No que estou focado neste mês.',
    upd: (d) => `Atualizado em ${d} · inspirado nas <a href="https://nownownow.com/about">páginas /now</a>`,
    rmH: 'Para onde estou indo, e o que já ficou para trás.',
    pjH: 'Trabalho recente, com a stack de cada um.',
    vdH: 'Em breve no YouTube.',
    vdP: 'Os bastidores dos meus projetos, com React, TypeScript e Node. O canal estreia em breve.',
    abH: 'De onde venho: quatro anos no CESAR, do sistema operacional ao navegador.',
    stH: 'As linguagens e ferramentas que uso no dia a dia.',
    stN: 'Em destaque: o que mais uso hoje.',
    ctH: 'Acompanhe a jornada.',
    ctP: 'O código fica no GitHub e os vídeos vão para o YouTube. Atualizo esta página toda semana.',
    soon: 'em breve',
    foot: 'Manaus, AM · Engenharia da Computação, UFAM',
    st: { done: 'feito', now: 'agora', next: 'depois' }, of: (d, n) => `${d} de ${n} feitos`, feat: 'Destaque',
    vs: { script: 'roteiro', rec: 'gravando', plan: 'planejado' },
    locale: 'pt-BR', menu: 'Seções', lang: 'Idioma'
  }
};

const NOW = [
  { k: t2('Building', 'Construindo'), t: t2('New features for the Lily’s Club platform, like “invite friends” with a discount on the next meetup.', 'Novas funções na plataforma do Lily’s Club, como o “convidar amigos” com desconto no próximo encontro.') },
  { k: t2('Studying', 'Estudando'), t: t2('UFAM’s Web Academy: Express, containers, testing and continuous deployment. Plus English toward C1.', 'Web Academy da UFAM: Express, contêineres, testes e deploy contínuo. E inglês rumo ao C1.') },
  { k: t2('Freelance', 'Freelance'), t: t2('A WhatsApp CRM for a client: lead funnel, follow-ups and sales metrics.', 'Um CRM de WhatsApp para um cliente: funil de leads, follow-up e métricas de vendas.') },
  { k: t2('Recording', 'Gravando'), t: t2('The channel’s first videos, showing the behind the scenes of my projects.', 'Os primeiros vídeos do canal, mostrando os bastidores dos meus projetos.') }
];

const RM = [
  { label: t2('My journey', 'Minha jornada'), mods: [
    [t2('Foundation', 'Base'), [[t2('Android internship at CESAR', 'Estágio Android no CESAR'), 'done'], [t2('Computer Engineering degree', 'Engenharia da Computação'), 'done'], [t2('English B2', 'Inglês B2'), 'done'], [t2('English C1', 'Inglês C1'), 'next']]],
    [t2('Proof of work', 'Prova de trabalho'), [[t2('Lily’s Club live', 'Lily’s Club no ar'), 'done'], [t2('Invite friends on Lily’s', 'Convidar amigos no Lily'), 'now'], [t2('This website', 'Este site'), 'now'], [t2('Open source project', 'Projeto open source'), 'next']]],
    [t2('Career', 'Carreira'), [[t2('Software Engineer at CESAR', 'Software Engineer no CESAR'), 'done'], [t2('YouTube channel live', 'Canal no YouTube no ar'), 'now'], [t2('Ten videos published', 'Dez vídeos publicados'), 'next'], [t2('My own product', 'Produto próprio'), 'next']]]
  ] },
  { label: t2('Web Academy', 'Web Academy'), mods: [
    ['Front-end', [[t2('HTML, CSS and DOM', 'HTML, CSS e DOM'), 'done'], ['JavaScript', 'done'], ['Bootstrap', 'done'], ['React', 'now'], [t2('State management', 'Gerenciamento de estado'), 'next']]],
    ['Back-end', [['Node.js', 'done'], ['TypeScript', 'done'], ['Express', 'now'], [t2('Databases', 'Banco de dados'), 'done'], ['REST APIs', 'done'], [t2('Sessions and auth', 'Sessões e autenticação'), 'next']]],
    [t2('Delivery', 'Entrega'), [[t2('Version control', 'Controle de versão'), 'done'], [t2('Agile process', 'Processo ágil'), 'done'], [t2('Containers', 'Contêineres'), 'next'], [t2('Testing', 'Testes'), 'next'], [t2('CI and deploy', 'CI e deploy'), 'next'], [t2('Guided final project', 'Projeto prático guiado'), 'next']]]
  ] },
  { label: t2('Full-stack', 'Full-stack'), mods: [
    ['Front-end', [['React', 'done'], ['TypeScript', 'done'], ['Vite', 'done'], ['Next.js App Router', 'now'], [t2('Testing with Vitest', 'Testes com Vitest'), 'next']]],
    ['Back-end', [['Node.js', 'done'], ['Prisma', 'done'], ['Supabase', 'done'], [t2('Queues and jobs', 'Filas e jobs'), 'next']]],
    [t2('Delivery', 'Entrega'), [[t2('Deploy on Vercel', 'Deploy na Vercel'), 'done'], ['Docker', 'now'], [t2('CI on GitHub', 'CI no GitHub'), 'now'], [t2('Observability', 'Observabilidade'), 'next']]]
  ] }
];

const PJ = [
  { n: 'Lily’s Club', d: t2('Website and platform for an in-person book club in Manaus: book of the month, past reads, FAQ, login and a meetup registration system with its own API.', 'Site e plataforma do clube do livro presencial de Manaus: livro do mês, acervo de leituras, FAQ, login e sistema de inscrição em encontros com API própria.'), t: ['React', 'Node.js', 'Prisma', 'Supabase', 'Vercel'], y: '2026', w: true, u: 'https://www.lilybookclub.com.br' },
  { n: t2('AI-powered web app', 'App web com IA'), d: t2('Real-time predictive charts that support business decisions. Built at CESAR, private code.', 'Gráficos preditivos em tempo real para apoiar decisões de negócio. Trabalho no CESAR, código privado.'), t: ['React', 'TypeScript', 'REST'], y: '2025', u: '#about' },
  { n: t2('React components for Mendix', 'Componentes React para Mendix'), d: t2('Custom widgets for data-heavy enterprise apps: an accordion and a filterable column selector.', 'Widgets próprios para apps corporativos com muitos dados: accordion e seletor de colunas com filtro.'), t: ['React', 'TypeScript', 'Mendix'], y: '2026', u: 'https://github.com/ThiagoAbreu9' }
];

const VD = [
  [t2('How I built the Lily’s Club platform', 'Como construí a plataforma do Lily’s Club'), 'script'],
  [t2('From Android to React: what changed in my career', 'Do Android ao React: o que mudou na minha carreira'), 'rec'],
  [t2('Reusable React components with TypeScript and Vite', 'Componentes React reutilizáveis com TypeScript e Vite'), 'plan'],
  [t2('An event registration API with Node.js and Prisma', 'API de inscrição em eventos com Node.js e Prisma'), 'plan'],
  [t2('What I’m learning at UFAM’s Web Academy', 'O que estou aprendendo no Web Academy da UFAM'), 'plan'],
  [t2('My development setup for 2027', 'Meu setup de desenvolvimento em 2027'), 'plan']
];

const XP = [
  { when: t2('Aug 2024 – now', 'ago 2024 – hoje'), role: 'Software Engineer', tag: 'React, TypeScript, Node.js', where: t2('CESAR · full-time · hybrid', 'CESAR · tempo integral · híbrido'), pts: [
    t2('Built from scratch an AI-integrated web app with real-time predictive charts that support business decisions.', 'Construí do zero uma aplicação web integrada a IA, com gráficos preditivos em tempo real para apoiar decisões de negócio.'),
    t2('Developed React components for enterprise Mendix apps with large datasets, improving navigation and filtering.', 'Desenvolvi componentes React para aplicações Mendix corporativas com grande volume de dados, melhorando a navegação e os filtros.'),
    t2('Built reusable UI components with React, TypeScript and Vite, cutting duplicated code and speeding up delivery.', 'Criei componentes de UI reutilizáveis com React, TypeScript e Vite, reduzindo código duplicado e acelerando entregas.'),
    t2('Integrated REST APIs and application state in an agile team, with Jira and GitLab.', 'Integrei APIs REST e estado da aplicação num time ágil, com Jira e GitLab.')] },
  { when: t2('Aug 2022 – Aug 2024', 'ago 2022 – ago 2024'), role: 'Software Engineering Intern', tag: 'Android, Java, Kotlin', where: t2('CESAR · internship', 'CESAR · estágio'), pts: [
    t2('Developed and maintained embedded Android framework components at the operating-system level.', 'Desenvolvi e mantive componentes do framework Android embarcado, no nível do sistema operacional.'),
    t2('Shipped changes through Gerrit code review, following the platform’s quality standards.', 'Entreguei mudanças por revisão de código no Gerrit, seguindo os padrões de qualidade da plataforma.')] },
  { when: '2026 – 2027', role: 'Web Academy', tag: t2('full-stack training', 'capacitação full stack'), where: t2('IComp/UFAM in partnership with Motorola', 'IComp/UFAM em parceria com a Motorola'), pts: [
    t2('Hands-on training in HTML, CSS, JavaScript, TypeScript, Node.js, Express, React, databases, REST APIs, containers, testing and continuous deployment, ending with a guided project.', 'Formação prática em HTML, CSS, JavaScript, TypeScript, Node.js, Express, React, bancos de dados, APIs REST, contêineres, testes e deploy contínuo, com um projeto guiado no fim.')] },
  { when: t2('graduated 2026', 'concluído em 2026'), role: t2('Computer Engineering', 'Engenharia da Computação'), tag: '', where: t2('Federal University of Amazonas (UFAM)', 'Universidade Federal do Amazonas (UFAM)'), pts: [] }
];

const STK = [
  [t2('Languages', 'Linguagens'), [['TypeScript', 1], ['JavaScript', 1], ['Java'], ['Kotlin'], ['SQL'], [t2('HTML & CSS', 'HTML e CSS')]]],
  ['Front-end', [['React', 1], ['Vite'], [t2('State management', 'Gerenciamento de estado')], ['Bootstrap'], ['Mendix']]],
  ['Back-end', [['Node.js', 1], ['Express'], ['REST APIs'], ['Prisma'], ['PostgreSQL'], ['Supabase']]],
  [t2('Delivery', 'Entrega'), [[t2('Git, GitLab & Gerrit', 'Git, GitLab e Gerrit')], ['Docker'], [t2('Testing', 'Testes')], ['CI/CD'], ['Vercel'], [t2('Scrum & Jira', 'Scrum e Jira')]]]
];

/* ---------- renderização: funções puras que devolvem HTML ---------- */
const tx = (L, v) => Array.isArray(v) ? v[L === 'en' ? 0 : 1] : v;
const fmtDate = (L, iso) => { try { return new Intl.DateTimeFormat(T[L].locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso)); } catch (e) { return iso.slice(0, 10); } };

const R = {
  now: (L) => NOW.map((n, i) => `<div class="rv" style="--d:${i * .06}s"><small>${esc(tx(L, n.k))}</small><p>${esc(tx(L, n.t))}</p></div>`).join(''),
  upd: (L, iso) => T[L].upd(`<time datetime="${esc(iso)}">${esc(fmtDate(L, iso))}</time>`),
  seg: (L, cur) => RM.map((r, i) => `<button type="button" role="tab" id="tab-${i}" aria-controls="mods" aria-selected="${i === cur}" tabindex="${i === cur ? 0 : -1}" data-i="${i}">${esc(tx(L, r.label))}</button>`).join(''),
  pct: (cur) => { const a = RM[cur].mods.flatMap((m) => m[1]); return [a.filter((x) => x[1] === 'done').length, a.length]; },
  mods: (L, cur) => RM[cur].mods.map(([n, its], i) => `<div class="mod" style="--d:${i * .08}s"><h3>${esc(tx(L, n))}<small>${its.filter((x) => x[1] === 'done').length}/${its.length}</small></h3>${its.map(([v, s]) => `<div class="it ${s}"><span>${esc(tx(L, v))}</span><em>${T[L].st[s]}</em></div>`).join('')}</div>`).join(''),
  pjs: (L) => PJ.map((p, i) => `<a class="pj rv${p.w ? ' wide' : ''}" style="--d:${i * .08}s" href="${esc(p.u)}"><div class="img">${p.w ? `<span class="badge">${T[L].feat}</span>` : ''}<span class="stk-line">${p.t.map(esc).join(' · ')}</span></div><h3>${esc(tx(L, p.n))} ↗<span>${p.y}</span></h3><p>${esc(tx(L, p.d))}</p></a>`).join(''),
  vds: (L) => VD.map(([v, s], i) => `<li class="rv" style="--d:${i * .05}s"><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="vt">${esc(tx(L, v))}</span><b class="vs ${s}">${T[L].vs[s]}</b></li>`).join(''),
  xp: (L) => XP.map((x) => `<article class="xi rv"><time>${esc(tx(L, x.when))}</time><div><h3>${esc(tx(L, x.role))}${x.tag ? ` <span>· ${esc(tx(L, x.tag))}</span>` : ''}</h3><p class="where">${esc(tx(L, x.where))}</p>${x.pts.length ? `<ul>${x.pts.map((p) => `<li>${esc(tx(L, p))}</li>`).join('')}</ul>` : ''}</div></article>`).join(''),
  stk: (L) => STK.map(([h, items], i) => `<div class="rv" style="--d:${i * .06}s"><h3>${esc(tx(L, h))}</h3><ul>${items.map(([v, k]) => `<li${k ? ' class="k"' : ''}>${esc(tx(L, v))}</li>`).join('')}</ul></div>`).join('')
};

g.SITE = { T, R, RM, tx };

/* ---------- navegador: idioma, abas, animações ---------- */
if (typeof document === 'undefined') return;
const $ = (s) => document.querySelector(s);
const root = document.documentElement;
const iso = root.dataset.updated || new Date().toISOString();
let L = 'en', cur = 0;
try { const s = localStorage.getItem('lang'); if (s === 'pt' || s === 'en') L = s; const r = localStorage.getItem('rm'); if (r !== null && RM[+r]) cur = +r; } catch (e) {}

const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 }) : null;
const watch = () => document.querySelectorAll('.rv:not(.in)').forEach((el) => io ? io.observe(el) : el.classList.add('in'));

const drawRM = (animate) => {
  const t = T[L];
  $('#seg').innerHTML = R.seg(L, cur);
  const [d, n] = R.pct(cur);
  const bar = $('#pb');
  if (animate) { bar.style.width = '0'; requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.width = Math.round(d / n * 100) + '%'; })); }
  else bar.style.width = Math.round(d / n * 100) + '%';
  $('#pt').textContent = t.of(d, n);
  $('#mods').innerHTML = R.mods(L, cur);
  $('#mods').setAttribute('aria-labelledby', 'tab-' + cur);
};

const render = () => {
  const t = T[L];
  root.lang = L === 'en' ? 'en' : 'pt-BR';
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = t[el.dataset.t]; });
  document.querySelectorAll('[data-h]').forEach((el) => { el.innerHTML = t[el.dataset.h]; });
  document.querySelectorAll('[data-aria]').forEach((el) => el.setAttribute('aria-label', t[el.dataset.aria]));
  document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.l === L)));
  $('#upd').innerHTML = R.upd(L, iso);
  $('#nowl').innerHTML = R.now(L);
  $('#pjs').innerHTML = R.pjs(L);
  $('#vds').innerHTML = R.vds(L);
  $('#xp').innerHTML = R.xp(L);
  $('#stk').innerHTML = R.stk(L);
  drawRM(true);
  watch();
};

document.querySelector('.lang').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b || b.dataset.l === L) return;
  L = b.dataset.l; try { localStorage.setItem('lang', L); } catch (er) {}
  render();
  document.querySelectorAll('.rv').forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) el.classList.add('in'); });
});
const pick = (i) => { cur = i; try { localStorage.setItem('rm', cur); } catch (er) {} drawRM(true); $('#tab-' + cur).focus(); };
$('#seg').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); });
$('#seg').addEventListener('keydown', (e) => {
  const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k && e.key !== 'Home' && e.key !== 'End') return;
  e.preventDefault();
  pick(e.key === 'Home' ? 0 : e.key === 'End' ? RM.length - 1 : (cur + k + RM.length) % RM.length);
});

const links = [...document.querySelectorAll('.menu a')];
const secs = links.map((a) => document.querySelector(a.getAttribute('href')));
if (io) {
  const nav = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { const i = secs.indexOf(en.target); links.forEach((l, j) => l.classList.toggle('on', i === j)); } }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach((s) => s && nav.observe(s));
}

if (L !== 'en') render(); else { $('#upd').innerHTML = R.upd(L, iso); drawRM(true); watch(); }
g.SITE_READY = true;
})(globalThis);
