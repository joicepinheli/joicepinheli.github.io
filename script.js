// Configurações
const GITHUB_USER = "joicepinheli";
const GITHUB_TOKEN = ""; // opcional: cole um token se desejar (não comitar em repositório público)
const headers = GITHUB_TOKEN ? { Authorization: `token ${GITHUB_TOKEN}` } : {};

// Projetos que devem aparecer primeiro como "Meus Últimos Projetos"
const FEATURED = [
  {
    name: "Otimizando-Sistema-Bancario-com-Python",
    url: "https://github.com/joicepinheli/Otimizando-Sistema-Bancario-com-Python",
    desc_pt: "Coleção de scripts e notebooks em Python voltados para otimização de processos bancários, automação de tarefas e análises de performance.",
    desc_en: "Collection of Python scripts and notebooks focused on optimizing banking processes, task automation and performance analysis."
  },
  {
    name: "projeto-transfer-learning-com-deep-learning",
    url: "https://github.com/joicepinheli/projeto-transfer-learning-com-deep-learning",
    desc_pt: "Projeto de Transfer Learning aplicando modelos de Deep Learning para classificação e fine-tuning com exemplos reproduzíveis.",
    desc_en: "Transfer Learning project applying Deep Learning models for classification and fine-tuning with reproducible examples."
  },
  {
    name: "lab-natty-or-not",
    url: "https://github.com/joicepinheli/lab-natty-or-not",
    desc_pt: "Laboratório experimental para detecção/classificação com notebooks, datasets e instruções para reprodução dos resultados.",
    desc_en: "Experimental lab for detection/classification with notebooks, datasets and instructions to reproduce results."
  }
];

// Elementos DOM
const galeriaEl = document.getElementById('galeria');
const loadingEl = document.getElementById('loading');

// Botões de contato e labels
const linkedinBtn = document.getElementById('linkedin-btn');
const emailBtn = document.getElementById('email-btn');
const linkedinLabel = document.getElementById('linkedin-label');
const emailLabel = document.getElementById('email-label');

// Seletor de idioma (topo e header)
const langButtons = [
  document.getElementById('btn-pt-top'),
  document.getElementById('btn-en-top'),
  document.getElementById('btn-pt-header'),
  document.getElementById('btn-en-header')
].filter(Boolean);

// Cria cartão de projeto
function createProjectCard({ name, html_url, homepage, description, desc_pt, desc_en }) {
  const article = document.createElement('article');
  article.className = 'cartao-projeto';

  const content = document.createElement('div');
  content.className = 'cartao-conteudo';

  const h3 = document.createElement('h3');
  h3.textContent = name;
  content.appendChild(h3);

  const pPt = document.createElement('p');
  pPt.className = 'descricao lang-pt';
  pPt.textContent = desc_pt || description || 'Sem descrição disponível.';
  content.appendChild(pPt);

  const pEn = document.createElement('p');
  pEn.className = 'descricao lang-en';
  pEn.style.display = 'none';
  pEn.textContent = desc_en || description || 'No description available.';
  content.appendChild(pEn);

  article.appendChild(content);

  const actions = document.createElement('div');
  actions.className = 'acoes';

  const repoBtn = document.createElement('a');
  repoBtn.className = 'btn btn-repo';
  repoBtn.href = html_url || '#';
  repoBtn.target = '_blank';
  repoBtn.rel = 'noopener';
  repoBtn.textContent = 'Ver repositório';
  actions.appendChild(repoBtn);

  if (homepage) {
    const demoBtn = document.createElement('a');
    demoBtn.className = 'btn';
    demoBtn.href = homepage;
    demoBtn.target = '_blank';
    demoBtn.rel = 'noopener';
    demoBtn.style.marginLeft = '8px';
    demoBtn.textContent = 'Ver demo';
    actions.appendChild(demoBtn);
  }

  article.appendChild(actions);
  return article;
}

// Renderiza os featured primeiro
function renderFeatured() {
  FEATURED.forEach(f => {
    const card = createProjectCard({
      name: f.name,
      html_url: f.url,
      description: f.desc_pt,
      desc_pt: f.desc_pt,
      desc_en: f.desc_en
    });
    galeriaEl.appendChild(card);
  });
}

// Busca repositórios do GitHub e renderiza os demais (exclui forks, repositórios vazios e os featured)
async function fetchAndRenderRepos() {
  try {
    const url = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=200&sort=updated`;
    const res = await fetch(url, { headers });
    if (!res.ok) {
      throw new Error('Erro ao buscar repositórios: ' + res.status);
    }
    const repos = await res.json();

    const featuredNames = FEATURED.map(f => f.name.toLowerCase());
    const filtered = repos
      .filter(r => !r.fork && r.size > 0)
      .filter(r => !featuredNames.includes(r.name.toLowerCase()));

    if (!filtered.length) {
      loadingEl.style.display = 'none';
      return;
    }

    filtered.forEach(r => {
      const card = createProjectCard({
        name: r.name,
        html_url: r.html_url,
        homepage: r.homepage,
        description: r.description,
        desc_pt: r.description,
        desc_en: r.description
      });
      galeriaEl.appendChild(card);
    });

    loadingEl.style.display = 'none';
  } catch (err) {
    console.error(err);
    loadingEl.textContent = 'Erro ao carregar projetos. Verifique o console.';
  }
}

// Atualiza textos dos botões de contato conforme idioma
function updateContactLabels(lang) {
  if (lang === 'pt') {
    linkedinLabel.textContent = 'LinkedIn';
    emailLabel.textContent = 'E‑mail';
    linkedinBtn.setAttribute('aria-label', 'LinkedIn');
    emailBtn.setAttribute('aria-label', 'E-mail');
  } else {
    linkedinLabel.textContent = 'LinkedIn';
    emailLabel.textContent = 'Email';
    linkedinBtn.setAttribute('aria-label', 'LinkedIn');
    emailBtn.setAttribute('aria-label', 'Email');
  }
}

// Idioma: alterna exibição de elementos .lang-pt / .lang-en e sincroniza botões
function setLang(lang) {
  const showPt = lang === 'pt';
  document.querySelectorAll('.lang-pt').forEach(el => el.style.display = showPt ? '' : 'none');
  document.querySelectorAll('.lang-en').forEach(el => el.style.display = showPt ? 'none' : '');
  // atualiza estado visual dos botões (top e header)
  const topPt = document.getElementById('btn-pt-top');
  const topEn = document.getElementById('btn-en-top');
  const headPt = document.getElementById('btn-pt-header');
  const headEn = document.getElementById('btn-en-header');
  if (topPt) topPt.classList.toggle('ativo', showPt);
  if (topEn) topEn.classList.toggle('ativo', !showPt);
  if (headPt) headPt.classList.toggle('ativo', showPt);
  if (headEn) headEn.classList.toggle('ativo', !showPt);
  document.body.classList.toggle('en-mode', !showPt);
  updateContactLabels(lang);
  try { localStorage.setItem('site_lang', showPt ? 'pt' : 'en'); } catch(e){}
}

// Inicialização
(function init() {
  // Ano no rodapé
  const ano = new Date().getFullYear();
  const anoEl = document.getElementById('ano');
  const anoEnEl = document.getElementById('ano-en');
  if (anoEl) anoEl.textContent = ano;
  if (anoEnEl) anoEnEl.textContent = ano;

  // Renderiza featured e busca os demais
  renderFeatured();
  fetchAndRenderRepos();

  // Idioma: preferência salva ou navegador
  const saved = (function(){ try { return localStorage.getItem('site_lang'); } catch(e) { return null; } })();
  const initial = saved || (navigator.language && navigator.language.startsWith('en') ? 'en' : 'pt');
  setLang(initial === 'pt' ? 'pt' : 'en');

  // Eventos dos botões de idioma (topo e header)
  const btnPtTop = document.getElementById('btn-pt-top');
  const btnEnTop = document.getElementById('btn-en-top');
  const btnPtHeader = document.getElementById('btn-pt-header');
  const btnEnHeader = document.getElementById('btn-en-header');

  if (btnPtTop) btnPtTop.addEventListener('click', () => setLang('pt'));
  if (btnEnTop) btnEnTop.addEventListener('click', () => setLang('en'));
  if (btnPtHeader) btnPtHeader.addEventListener('click', () => setLang('pt'));
  if (btnEnHeader) btnEnHeader.addEventListener('click', () => setLang('en'));
})();
