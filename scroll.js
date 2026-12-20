(() => {
  const doc = document;
  const root = doc.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentLanguage = 'pt';
  try { currentLanguage = window.localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'pt'; } catch {}
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  const localizedDirectText = [
    ['.site-nav .nav-link[href="#sobre"]','About'],['.site-nav .nav-link[href="#trabalho"]','Projects'],['.site-nav .nav-link[href="#contacto"]','Contact'],['.site-nav .nav-availability','Open to opportunities'],
    ['.hero-copy .eyebrow',' PORTFOLIO · 2026'],['.hero-copy h1',"Hello, I'm "],['.hero-copy .about-lead','IT Systems Technician / Software Technician'],['.label-top',' BUILDING WITH PURPOSE'],
    ['#sobre > .section-heading h2','Curiosity.'],['#curiosity-timeline-title','Journey'],['#sobre .text-link','Download CV'],['#skills-title','Practical experience.'],['.project-demo-section .section-heading h2','Explore each project'],['.contact-panel h2','Interested?'],['.contact-form button[type="submit"]','Send message'],['.project-inline-site-action .site-visit-button','Visit site'],['.project-inline-close','Close'],['.social-links-section h2','Find me '],['.project-demo-card .demo-link','Projects'],['.contact-button','Contact me']
  ];
  const localizedPlainText = [
    ['#sobre > .section-heading h2 .muted-heading','Real-world impact.'],['#sobre .section-heading .eyebrow','01 / ABOUT ME'],['#sobre .section-index','ABOUT'],
    ['#sobre .about-lead','I am an IT Systems and Software Technician interested in creating solutions for people.'],['#sobre .body-copy','Throughout my journey, I have gained experience in programming, cybersecurity and AI. I am looking for opportunities to help people and businesses.'],
    ['.timeline-current-kicker','CURRENT STAGE'],['.curiosity-timeline-item:nth-child(1) p','Strengthened my IT fundamentals.'],['.curiosity-timeline-item:nth-child(2) p','Developed applications and algorithms.'],['.curiosity-timeline-item:nth-child(3) p','Worked with several programming languages, completed an internship and developed APIs.'],
    ['#skills-title .muted-heading','in practice.'],['.skills-count','05 AREAS OF EXPERIENCE'],['.skills-row .skill-card:nth-child(1) p','Assembling and disassembling computers.'],['.skills-row .skill-card:nth-child(2) p','Installing, configuring and troubleshooting operating systems.'],['.skills-row .skill-card:nth-child(3) p','Developing programs and algorithms in languages such as C, Python, Java and more.'],['.skills-row .skill-card:nth-child(4) p','Knowledge of security standards and good practices for IT systems.'],['.skills-row .skill-card:nth-child(5) p','Experience using several artificial intelligence models and LLMs.'],
    ['.skills-row .skill-card:nth-child(1) h3','Hardware'],['.skills-row .skill-card:nth-child(2) h3','Software'],['.skills-row .skill-card:nth-child(3) h3','Programming'],['.skills-row .skill-card:nth-child(4) h3','Cybersecurity'],['.skills-row .skill-card:nth-child(5) h3','Artificial Intelligence'],
    ['.project-demo-section .section-heading .eyebrow','02 / PROJECT DEMOS'],['.project-demo-section .section-heading h2 .muted-heading','in detail.'],['.project-demo-card:nth-child(1) h3','Equipment Maintenance'],['.project-demo-card:nth-child(2) h3','Websites'],['.project-demo-card:nth-child(3) h3','Algorithms in C'],['.project-demo-card:nth-child(4) h3','Java Applications'],['.project-demo-card:nth-child(5) h3','Python Algorithms'],['.project-demo-card:nth-child(6) h3','FlutterFlow Applications'],['.project-demo-card:nth-child(7) h3','JavaScript Games'],['.project-demo-card:nth-child(5) .demo-tags span:last-child','Algorithms'],['.project-demo-card:nth-child(6) .demo-tags span:last-child','Apps'],['.project-demo-card:nth-child(7) .demo-tags span:last-child','Games'],
    ['.project-inline-demo > .eyebrow','DEMO'],
    ['#contacto .contact-panel .eyebrow','03 / NEXT STEP'],['#contacto .contact-panel h2 .text-gradient','Get in touch!'],['#formulario-contacto .form-intro .eyebrow','SEND ME AN EMAIL'],['#formulario-contacto .form-intro .body-copy','Fill in the form and I will get back to you as soon as possible.'],['label[for="nome"]','Name'],['label[for="email"]','Email'],['label[for="assunto"]','Subject'],['label[for="mensagem"]','Message'],['.form-note','Your email app will open to send the message.'],
    ['.social-links-section .eyebrow','04 / SOCIAL LINKS'],['.social-links-section h2 .muted-heading','online.'],['.back-top','BACK TO TOP']
  ];
  const localizedAttributes = [
    ['.navbar-brand','aria-label','Home'],['.portrait-core','aria-label','Animated code terminal with programming symbols'],['.text-link','aria-label','Download CV'],
    ['.skills-row','aria-label','Skills and experience'],['.nav-socials','aria-label','Social media links'],['.social-buttons','aria-label','Social media links'],['.project-demo-section','aria-label','Demonstrations of seven projects'],['#project-demo-track','aria-label','Demonstrations of seven projects'],['#project-demo-dots','aria-label','Choose a project demonstration'],
    ['.project-demo-arrows button[data-demo-direction="-1"]','aria-label','Previous demonstration'],['.project-demo-arrows button[data-demo-direction="1"]','aria-label','Next demonstration'],['.project-inline-close','aria-label','Close project details'],
    ['.project-demo-card:nth-child(1)','aria-label','Project 1 of 7: Equipment Maintenance'],['.project-demo-card:nth-child(2)','aria-label','Project 2 of 7: Websites'],['.project-demo-card:nth-child(3)','aria-label','Project 3 of 7: Algorithms in C'],['.project-demo-card:nth-child(4)','aria-label','Project 4 of 7: Java Applications'],['.project-demo-card:nth-child(5)','aria-label','Project 5 of 7: Python Algorithms'],['.project-demo-card:nth-child(6)','aria-label','Project 6 of 7: FlutterFlow Applications'],['.project-demo-card:nth-child(7)','aria-label','Project 7 of 7: JavaScript Games'],
    ['.project-demo-card:nth-child(1) .project-demo-visual','aria-label','Hardware project visual demonstration'],['.project-demo-card:nth-child(2) img','alt','Technologies used to build websites'],['.project-demo-card:nth-child(3) img','alt','Programming languages used for the algorithms'],['.project-demo-card:nth-child(4) img','alt','Java logo'],['.project-demo-card:nth-child(5) img','alt','Python logo'],['.project-demo-card:nth-child(6) img','alt','FlutterFlow logo'],['.project-demo-card:nth-child(7) img','alt','JavaScript logo'],
    ['.project-inline-site-image[href*="corridascaterham"]','aria-label','Open the Caterham Races website in a new tab'],['.project-inline-site-image[href*="corridascaterham"] img','alt','Screenshot of the Caterham Races website'],['.project-inline-site-image[href*="dacaldasjogo"]','aria-label','Open the Da Caldas Jogo game in a new tab'],['.project-inline-site-image[href*="dacaldasjogo"] img','alt','Screenshot of the Da Caldas Jogo game'],['.project-inline-site-image[href*="monaco"]','aria-label','Open the Monaco website in a new tab'],['.project-inline-site-image[href*="monaco"] img','alt','Screenshot of the Monaco website with navigation, heading and country information'],['#project-inline-java-video iframe','title','Java applications demonstration video'],['#project-inline-flutterflow-video iframe','title','FlutterFlow application demonstration video'],['#project-inline-loader','aria-label','Project demonstration preview in progress'],
  ];
  const localizedPlaceholders = [
    ['#nome','placeholder','Your name'],['#email','placeholder','name@example.com'],['#assunto','placeholder','What would you like to discuss?'],['#mensagem','placeholder','Tell me a little more...']
  ];
  const setDirectText = (element, value, english) => {
    const node = [...element.childNodes].find(child => child.nodeType === Node.TEXT_NODE && child.data.trim());
    if (!node) return;
    if (!originalText.has(node)) originalText.set(node,node.data);
    node.data = english ? value : originalText.get(node);
  };
  const setPlainText = (element, value, english) => {
    if (!originalText.has(element)) originalText.set(element,element.textContent);
    element.textContent = english ? value : originalText.get(element);
  };
  const setLocalizedAttribute = (element, attribute, value, english) => {
    let values = originalAttributes.get(element);
    if (!values) { values = new Map(); originalAttributes.set(element,values); }
    if (!values.has(attribute)) values.set(attribute,element.getAttribute(attribute));
    const original = values.get(attribute);
    if (english) element.setAttribute(attribute,value);
    else if (original === null) element.removeAttribute(attribute);
    else element.setAttribute(attribute,original);
  };
  const applyLanguage = language => {
    currentLanguage = language === 'en' ? 'en' : 'pt';
    const english = currentLanguage === 'en';
    root.lang = english ? 'en' : 'pt-PT';
    localizedDirectText.forEach(([selector,value]) => doc.querySelectorAll(selector).forEach(element => setDirectText(element,value,english)));
    localizedPlainText.forEach(([selector,value]) => doc.querySelectorAll(selector).forEach(element => setPlainText(element,value,english)));
    localizedAttributes.forEach(([selector,attribute,value]) => doc.querySelectorAll(selector).forEach(element => setLocalizedAttribute(element,attribute,value,english)));
    localizedPlaceholders.forEach(([selector,attribute,value]) => doc.querySelectorAll(selector).forEach(element => setLocalizedAttribute(element,attribute,value,english)));
    doc.querySelectorAll('.curiosity-timeline-item.is-current').forEach(item => {
      const title = doc.getElementById('curiosity-current-title');
      if (title) title.textContent = english ? item.dataset.titleEn : item.dataset.title;
    });
    doc.querySelectorAll('.project-demo-dots button').forEach((button,index) => button.setAttribute('aria-label',english ? `Go to demonstration ${index+1}` : `Ir para a demonstração ${index+1}`));
    doc.querySelectorAll('.project-demo-card').forEach(card => card.setAttribute('aria-roledescription',english ? 'project demonstration' : 'demonstração de projeto'));
    const toggleLabel = doc.getElementById('languageToggleLabel');
    if (toggleLabel) toggleLabel.textContent = english ? 'Português' : 'English';
    const languageButton = doc.getElementById('languageToggle');
    if (languageButton) {
      languageButton.setAttribute('aria-label',english ? 'Switch language to Portuguese' : 'Mudar idioma para inglês');
      languageButton.title = english ? 'Switch language to Portuguese' : 'Mudar idioma para inglês';
    }
    doc.title = english ? 'João Martins — Portfolio' : 'João Martins — Portefólio';
    const description = doc.querySelector('meta[name="description"]');
    if (description) description.content = english ? 'Professional portfolio of João Martins. Projects, skills and contact.' : 'Portefólio profissional de João Martins. Projetos, competências e contacto.';
  };
  applyLanguage(currentLanguage);
  const smoothScrollTo = targetTop => window.scrollTo({top:targetTop,behavior:reduceMotion?'auto':'smooth'});
  doc.addEventListener('click',event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.hasAttribute('data-bs-toggle') || link.target || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || reduceMotion) return;
    const targetId = decodeURIComponent(link.hash.slice(1));
    const target = doc.getElementById(targetId);
    if (!target) return;
    event.preventDefault();
    try { window.history.pushState(null,'',link.hash); } catch {}
    const padding = Number.parseFloat(window.getComputedStyle(root).scrollPaddingTop) || 0;
    smoothScrollTo(target.getBoundingClientRect().top+window.scrollY-padding);
  });

  const projectSlug = file => file.toLowerCase().replace(/\.html$/,'').replace(/[^a-z0-9-]/g,'-');
  const fileName = decodeURIComponent(window.location.pathname.split('/').pop() || '').toLowerCase();
  doc.querySelectorAll('.project-demo-card').forEach(card => {
    const link = card.querySelector('.demo-link[href]');
    const art = card.querySelector('.project-demo-visual');
    if (!link || !art) return;
    const targetFile = new URL(link.getAttribute('href'),window.location.href).pathname.split('/').pop();
    art.style.viewTransitionName = `project-visual-${projectSlug(targetFile)}`;
  });
  const detailArt = doc.querySelector('.project-page .detail-art');
  if (detailArt && fileName.endsWith('.html')) detailArt.style.viewTransitionName = `project-visual-${projectSlug(fileName)}`;

  const nativePageTransitions = window.CSS && CSS.supports('view-transition-name: root') && window.location.protocol !== 'file:';
  if (!reduceMotion && !nativePageTransitions) {
    root.classList.add('page-transition-fallback');
    requestAnimationFrame(() => root.classList.add('page-transition-enter'));
    doc.addEventListener('click', event => {
      const link = event.target.closest('a[href]');
      if (!link || link.target || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const href = link.getAttribute('href');
      if (!href || !/\.html(?:[?#].*)?$/i.test(href)) return;
      const destination = new URL(href,window.location.href);
      if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return;
      event.preventDefault();
      root.classList.remove('page-transition-enter');
      window.requestAnimationFrame(() => root.classList.add('page-transition-leave'));
      window.setTimeout(() => window.location.assign(destination.href),210);
    });
  }

  const processGrid = doc.querySelector('.project-page .story-grid');
  if (processGrid) {
    processGrid.classList.add('project-process-timeline');
    const articles = [...processGrid.querySelectorAll(':scope > article')];
    const nav = doc.createElement('nav');
    nav.className = 'project-timeline-nav';
    nav.setAttribute('aria-label','Etapas do processo do projeto');
    const navHeading = doc.createElement('p');
    navHeading.className = 'project-timeline-nav-heading';
    navHeading.textContent = 'PROCESSO DO PROJETO';
    const navList = doc.createElement('div');
    navList.className = 'project-timeline-nav-list';
    articles.forEach((article,index) => {
      const id = `process-step-${index+1}`;
      article.id = id;
      article.classList.add('project-timeline-step');
      const eyebrow = article.querySelector('.eyebrow');
      const label = eyebrow ? eyebrow.textContent.replace(/\s+/g,' ').trim().split('/').pop().trim() : `Etapa ${index+1}`;
      const link = doc.createElement('a');
      link.href = `#${id}`;
      link.className = 'project-timeline-nav-link';
      const number = doc.createElement('span');
      number.textContent = String(index+1).padStart(2,'0');
      const title = doc.createElement('span');
      title.textContent = label;
      link.append(number,title);
      navList.appendChild(link);
    });
    nav.append(navHeading,navList);
    processGrid.insertBefore(nav,processGrid.firstChild);
  }

  const topProgress = doc.createElement('div');
  topProgress.className = 'scroll-progress-top';
  topProgress.setAttribute('aria-hidden', 'true');
  topProgress.innerHTML = '<span></span>';
  doc.body.appendChild(topProgress);
  const topFill = topProgress.firstElementChild;

  const revealSelector = '.hero-copy,.portrait-frame,.section-heading,.about-lead,.info-panel,.skills-showcase-heading,.curiosity-timeline-heading,.curiosity-timeline-current,.skill-card,.project-demo-card,.project-timeline-nav,.contact-panel,.contact-form-wrap,.social-buttons,.detail-hero,.facts,.story-grid article,.result-panel,.detail-bottom';
  const revealItems = [...doc.querySelectorAll(revealSelector)];
  if ('IntersectionObserver' in window && !reduceMotion) {
    root.classList.add('scroll-effects-ready');
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    }, { threshold: .12, rootMargin: '0px 0px -5% 0px' });
    revealItems.forEach(item => {
      item.classList.add('scroll-reveal');
      const siblingIndex = [...item.parentElement.children].indexOf(item);
      if (item.matches('.skill-card,.project-demo-card,.story-grid article')) item.style.setProperty('--reveal-delay', `${Math.min(siblingIndex,4)*65}ms`);
      revealObserver.observe(item);
    });
  }

  const demoTrack = doc.getElementById('project-demo-track');
  if (demoTrack) {
    const demoCards = [...demoTrack.querySelectorAll('.project-demo-card')];
    const demoDotContainer = doc.getElementById('project-demo-dots');
    const demoDots = [];
    const demoCounter = doc.getElementById('project-demo-current');
    const demoTotal = doc.getElementById('project-demo-total');
    const demoProgress = doc.getElementById('project-demo-progress-fill');
    const demoArrows = [...doc.querySelectorAll('[data-demo-direction]')];
    const inlinePanel = doc.getElementById('project-inline-details');
    const inlineFields = {
      kicker: doc.getElementById('project-inline-kicker'),
      title: doc.getElementById('project-inline-title'),
      lead: doc.getElementById('project-inline-lead'),
      exampleLabel: doc.getElementById('project-inline-example-label'),
      code: doc.getElementById('project-inline-code')
    };
    const inlineLogos = doc.getElementById('project-inline-logos');
    const inlineSitePreview = doc.getElementById('project-inline-site-preview');
    const inlineJsGames = doc.getElementById('project-inline-js-games');
    const inlineLoader = doc.getElementById('project-inline-loader');
    const inlineFlutterflowVideo = doc.getElementById('project-inline-flutterflow-video');
    const inlineJavaVideo = doc.getElementById('project-inline-java-video');
    const logo = (name,slug) => ({name,src:`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`});
    const projectDetails = [
      {category:'HARDWARE',title:'Diagnóstico, Resolução e Manutenção técnica',lead:'Um exemplo de página para mostrar como analisaste um sistema, encontraste a origem de um problema e definiste uma solução.',logos:[{name:'Hardware',mark:'CHIP'}],exampleLabel:'DIAGNÓSTICO DE REDE',sample:'ipconfig /all\n\nAdaptador Ethernet\nEndereço IPv4 . . . . . : 192.168.1.24\nGateway predefinido . . : 192.168.1.1\n\nVerificar: endereço, gateway e DNS.' ,demo:'[Resume a principal melhoria numa frase] Se conseguires medir o impacto, acrescenta um valor ou uma comparação concreta.'},
      {category:'PROGRAMAÇÃO',title:'Desenvolvimento de um site',lead:'Uma página para apresentar o objetivo do site, as decisões técnicas e a experiência criada para quem o utiliza.',logos:[logo('HTML5','html5'),logo('CSS3','css3'),logo('Bootstrap','bootstrap')],exampleLabel:'COMPONENTE WEB',sample:'<button class="btn btn-primary">\n  Ver projetos\n</button>\n\n.btn-primary {\n  border-radius: 999px;\n}',demo:'Perspetiva do site do ponto de vista do utilizador.'},
      {category:'SISTEMAS',title:'Pensar, Projetar e Executar o algoritmo.',lead:'Um exemplo de página para mostrar como analisaste um sistema, encontraste a origem de um problema e definiste uma solução.',logos:[logo('C','c'),logo('C++','cplusplus'),logo('C#','csharp'),logo('Python','python'),logo('Java','java')],exampleLabel:'ALGORITMO EM C',sample:'#include <stdio.h>\n\nint soma(const int valores[], int n) {\n  int total = 0;\n  for (int i = 0; i < n; i++)\n    total += valores[i];\n  return total;\n}',demo:'Se conseguires medir o impacto, acrescenta um valor ou uma comparação concreta.'},
      {category:'APLICAÇÕES',title:'Aplicações em Java',lead:'Apresenta aqui o objetivo da aplicação, as funcionalidades implementadas e as decisões técnicas do projeto.',logos:[logo('Java','java')],exampleLabel:'EXEMPLO JAVA',sample:'import java.util.List;\n\nint somar(List<Integer> valores) {\n  return valores.stream()\n      .mapToInt(Integer::intValue)\n      .sum();\n}',demo:'[Insere aqui a captura de ecrã ou o resultado principal] Mostra uma funcionalidade que ajude a perceber rapidamente o que a aplicação faz.'},
      {category:'PROGRAMAÇÃO',title:'Algoritmos em Python',lead:'Mostra como transformaste um problema em passos claros e numa solução executável em Python.',logos:[logo('Python','python')],exampleLabel:'EXEMPLO PYTHON',sample:'valores = [12, 7, 18, 4]\nmedia = sum(valores) / len(valores)\n\nprint(f"Média: {media:.1f}")\n# Média: 10.2',demo:'[Insere uma captura do código ou do resultado] Inclui um exemplo de entrada e saída para mostrar o comportamento do algoritmo.'},
      {category:'APLICAÇÕES',title:'Aplicações em Flutterflow',lead:'Aplicação desenvolvida com FlutterFlow.',logos:[],exampleLabel:'',sample:'',demo:'Vídeo de demonstração da aplicação.'},
      {category:'JOGOS',title:'Jogos em JavaScript',lead:'Jogos interativos desenvolvidos com JavaScript para o navegador.',logos:[logo('JavaScript','javascript')],exampleLabel:'LÓGICA DE JOGO',sample:'const jogador = { pontos: 0 };\n\nfunction recolherMoeda() {\n  jogador.pontos += 1;\n  atualizarPontuacao(jogador.pontos);\n}',demo:'Jogos interativos criados com JavaScript.'},
    ];
    const projectDetailsEnglish = [
      {category:'HARDWARE',title:'Diagnostics, Troubleshooting and Technical Maintenance',lead:'An example of how you analyzed a system, found the source of a problem and defined a solution.',exampleLabel:'NETWORK DIAGNOSTICS',sample:'ipconfig /all\n\nEthernet adapter\nIPv4 address . . . . . : 192.168.1.24\nDefault gateway . . . : 192.168.1.1\n\nCheck: address, gateway and DNS.',demo:'[Summarize the main improvement in one sentence] Add a concrete value or comparison if you can measure the impact.'},
      {category:'DEVELOPMENT',title:'Website Development',lead:'A page to present the website’s purpose, technical decisions and the experience created for its users.',exampleLabel:'WEB COMPONENT',sample:'<button class="btn btn-primary">\n  View projects\n</button>\n\n.btn-primary {\n  border-radius: 999px;\n}',demo:'A view of the website from the user’s perspective.'},
      {category:'SYSTEMS',title:'Plan, Design and Build the Algorithm',lead:'An example of how you analyzed a system, found the source of a problem and defined a solution.',exampleLabel:'C ALGORITHM',sample:'#include <stdio.h>\n\nint sum(const int values[], int n) {\n  int total = 0;\n  for (int i = 0; i < n; i++)\n    total += values[i];\n  return total;\n}',demo:'Add a concrete value or comparison if you can measure the impact.'},
      {category:'APPLICATIONS',title:'Java Applications',lead:'Present the application’s purpose, implemented features and the technical decisions behind the project.',exampleLabel:'JAVA EXAMPLE',sample:'import java.util.List;\n\nint sum(List<Integer> values) {\n  return values.stream()\n      .mapToInt(Integer::intValue)\n      .sum();\n}',demo:'[Add a screenshot or the main result here] Show a feature that quickly explains what the application does.'},
      {category:'PROGRAMMING',title:'Python Algorithms',lead:'Show how you turned a problem into clear steps and an executable Python solution.',exampleLabel:'PYTHON EXAMPLE',sample:'values = [12, 7, 18, 4]\naverage = sum(values) / len(values)\n\nprint(f"Average: {average:.1f}")\n# Average: 10.2',demo:'[Add a screenshot of the code or result] Include an input and output example to show how the algorithm behaves.'},
      {category:'APPLICATIONS',title:'FlutterFlow Applications',lead:'Application developed with FlutterFlow.',exampleLabel:'',sample:'',demo:'Application demonstration video.'},
      {category:'GAMES',title:'JavaScript Games',lead:'Interactive games developed with JavaScript for the browser.',exampleLabel:'GAME LOGIC',sample:'const player = { score: 0 };\n\nfunction collectCoin() {\n  player.score += 1;\n  updateScore(player.score);\n}',demo:'Interactive games created with JavaScript.'}
    ];
    let selectedProject = null;
    const renderProjectCopy = index => {
      const details = currentLanguage === 'en' ? projectDetailsEnglish[index] : projectDetails[index];
      if (!details) return;
      inlineFields.kicker.textContent = `${currentLanguage === 'en' ? 'PROJECT' : 'PROJETO'} ${String(index + 1).padStart(2,'0')} · ${details.category}`;
      inlineFields.title.textContent = details.title;
      inlineFields.lead.textContent = details.lead;
      if (inlineFields.exampleLabel) inlineFields.exampleLabel.textContent = details.exampleLabel || '';
      if (inlineFields.code) inlineFields.code.textContent = details.sample || '';
    };
    const closeProjectDetails = () => {
      if (!inlinePanel || inlinePanel.hidden) return;
      const flutterflowFrame = inlineFlutterflowVideo?.querySelector('iframe');
      if (flutterflowFrame) flutterflowFrame.src = flutterflowFrame.src;
      const javaFrame = inlineJavaVideo?.querySelector('iframe');
      if (javaFrame) javaFrame.src = javaFrame.src;
      if (reduceMotion) {
        inlinePanel.hidden = true;
        inlinePanel.classList.remove('is-open');
        inlinePanel.style.height = '';
      } else {
      inlinePanel.style.height = `${inlinePanel.scrollHeight}px`;
      requestAnimationFrame(() => {
        inlinePanel.style.height = '0px';
        inlinePanel.classList.remove('is-open');
      });
      inlinePanel.addEventListener('transitionend', () => {
        if (!inlinePanel.classList.contains('is-open')) {
          inlinePanel.hidden = true;
          inlinePanel.style.height = '';
        }
      }, {once:true});
      }
      demoCards.forEach(card => {
        const button = card.querySelector('.demo-link');
        if (button) button.setAttribute('aria-expanded','false');
      });
      selectedProject = null;
    };
    const openProjectDetails = (index, button) => {
      const details = projectDetails[index];
      if (!details || !inlinePanel) return;
      if (selectedProject === index && !inlinePanel.hidden) {
        closeProjectDetails();
        return;
      }
      renderProjectCopy(index);
      if (inlineLogos) {
        inlineLogos.replaceChildren(...details.logos.map(item => {
          const entry = doc.createElement('span');
          entry.className = item.src ? 'project-tech-logo' : 'project-tech-logo project-tech-concept';
          if (item.src) {
            const image = doc.createElement('img');
            image.src = item.src;
            image.alt = '';
            image.loading = 'lazy';
            image.width = 38;
            image.height = 38;
            entry.appendChild(image);
          } else {
            const mark = doc.createElement('b');
            mark.textContent = item.mark;
            entry.appendChild(mark);
          }
          const name = doc.createElement('span');
          name.textContent = item.name;
          entry.appendChild(name);
          return entry;
        }));
      }
      if (inlineSitePreview) inlineSitePreview.hidden = index !== 1;
      if (inlineJsGames) inlineJsGames.hidden = index !== 6;
      if (inlineLoader) inlineLoader.hidden = ![0,2,4].includes(index);
      if (index !== 5 && inlineFlutterflowVideo && !inlineFlutterflowVideo.hidden) {
        const frame = inlineFlutterflowVideo.querySelector('iframe');
        if (frame) frame.src = frame.src;
      }
      if (index !== 3 && inlineJavaVideo && !inlineJavaVideo.hidden) {
        const frame = inlineJavaVideo.querySelector('iframe');
        if (frame) frame.src = frame.src;
      }
      if (inlineFlutterflowVideo) inlineFlutterflowVideo.hidden = index !== 5;
      if (inlineJavaVideo) inlineJavaVideo.hidden = index !== 3;
      inlinePanel.hidden = false;
      inlinePanel.style.height = '0px';
      selectedProject = index;
      demoCards.forEach(card => {
        const projectButton = card.querySelector('.demo-link');
        if (projectButton) projectButton.setAttribute('aria-expanded',projectButton === button ? 'true' : 'false');
      });
      requestAnimationFrame(() => {
        inlinePanel.classList.add('is-open');
        if (reduceMotion) {
          inlinePanel.style.height = 'auto';
          return;
        }
        inlinePanel.style.height = `${inlinePanel.scrollHeight}px`;
        window.setTimeout(() => inlinePanel.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'nearest'}), 110);
      });
    };
    demoCards.forEach(card => {
      const button = card.querySelector('.demo-link[data-project-index]');
      if (button) button.addEventListener('click',() => openProjectDetails(Number(button.dataset.projectIndex),button));
    });
    inlinePanel?.querySelector('.project-inline-close')?.addEventListener('click',closeProjectDetails);
    inlinePanel?.addEventListener('transitionend',event => {
      if (event.target === inlinePanel && inlinePanel.classList.contains('is-open')) inlinePanel.style.height = 'auto';
    });
    doc.addEventListener('portfolio-language-change',() => {
      if (selectedProject !== null && !inlinePanel.hidden) renderProjectCopy(selectedProject);
    });
    let activeDemo = 0;
    let projectSectionSeen = false;
    let demoUpdateQueued = false;
    demoCards.forEach((card,index) => {
      card.setAttribute('aria-roledescription',currentLanguage === 'en' ? 'project demonstration' : 'demonstração de projeto');
      if (!demoDotContainer) return;
      const dot = doc.createElement('button');
      dot.type = 'button';
      dot.dataset.demoTarget = String(index);
      dot.setAttribute('aria-label',currentLanguage === 'en' ? `Go to demonstration ${index+1}` : `Ir para a demonstração ${index+1}`);
      dot.textContent = String(index+1).padStart(2,'0');
      demoDotContainer.appendChild(dot);
      demoDots.push(dot);
    });
    if (demoTotal) demoTotal.textContent = String(demoCards.length).padStart(2,'0');
    const setActiveDemo = index => {
      const previousActiveDemo = activeDemo;
      activeDemo = Math.max(0,Math.min(index,demoCards.length-1));
      if (selectedProject !== null && activeDemo !== selectedProject) closeProjectDetails();
      demoCards.forEach((card,i) => {
        card.classList.toggle('is-current',i===activeDemo);
        card.setAttribute('aria-current',i===activeDemo ? 'true' : 'false');
      });
      demoDots.forEach((dot,i) => {
        const active = i===activeDemo;
        dot.classList.toggle('is-active',active);
        if (active) dot.setAttribute('aria-current','true');
        else dot.removeAttribute('aria-current');
      });
      if (demoCounter) demoCounter.textContent = String(activeDemo+1).padStart(2,'0');
      if (demoProgress) demoProgress.style.width = `${((activeDemo+1)/demoCards.length)*100}%`;
      demoArrows.forEach(arrow => {
        const direction = Number(arrow.dataset.demoDirection);
        arrow.disabled = direction < 0 ? activeDemo===0 : activeDemo===demoCards.length-1;
      });
      if (projectSectionSeen && previousActiveDemo !== activeDemo) {
        const activeButton = demoCards[activeDemo]?.querySelector('.demo-link[data-project-index]');
        if (activeButton) openProjectDetails(activeDemo, activeButton);
      }
    };
    const goToDemo = index => {
      const target = Math.max(0,Math.min(index,demoCards.length-1));
      demoTrack.scrollTo({left:demoCards[target].offsetLeft,behavior:reduceMotion?'auto':'smooth'});
      setActiveDemo(target);
    };
    const syncDemoFromScroll = () => {
      demoUpdateQueued = false;
      const center = demoTrack.scrollLeft + demoTrack.clientWidth/2;
      let closest = 0;
      let distance = Number.POSITIVE_INFINITY;
      demoCards.forEach((card,index) => {
        const cardCenter = card.offsetLeft + card.offsetWidth/2;
        const nextDistance = Math.abs(cardCenter-center);
        if (nextDistance < distance) {distance=nextDistance;closest=index;}
      });
      setActiveDemo(closest);
    };
    demoTrack.addEventListener('scroll',() => {
      if (demoUpdateQueued) return;
      demoUpdateQueued = true;
      window.requestAnimationFrame(syncDemoFromScroll);
    },{passive:true});
    demoTrack.addEventListener('keydown',event => {
      if (event.key==='ArrowRight') {event.preventDefault();goToDemo(activeDemo+1);}
      if (event.key==='ArrowLeft') {event.preventDefault();goToDemo(activeDemo-1);}
    });
    demoDots.forEach(dot => dot.addEventListener('click',() => goToDemo(Number(dot.dataset.demoTarget))));
    demoArrows.forEach(arrow => arrow.addEventListener('click',() => goToDemo(activeDemo+Number(arrow.dataset.demoDirection))));
    window.addEventListener('resize',syncDemoFromScroll,{passive:true});
    setActiveDemo(0);
    const projectSection = doc.querySelector('.project-demo-section');
    if (projectSection && 'IntersectionObserver' in window) {
      const projectObserver = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        projectSectionSeen = true;
        projectObserver.disconnect();
        const activeButton = demoCards[activeDemo]?.querySelector('.demo-link[data-project-index]');
        if (activeButton) openProjectDetails(activeDemo, activeButton);
      }, {threshold: 0.18});
      projectObserver.observe(projectSection);
    }
  }

  const storyItems = doc.querySelectorAll('.project-page .story-grid article');
  const indexSections = doc.querySelectorAll('main > section[id]');
  const tracked = storyItems.length ? [...storyItems] : [...indexSections];
  const updateTrackedSection = item => {
    if (!item) return;
    tracked.forEach(target => target.classList.toggle('is-scroll-active', target === item));
    doc.querySelectorAll('.project-timeline-nav-link').forEach((link,index) => {
      const active = tracked[index] === item;
      link.classList.toggle('is-active',active);
      if (active) link.setAttribute('aria-current','step');
      else link.removeAttribute('aria-current');
    });
    if (item.id) {
      doc.querySelectorAll('.site-nav .nav-link[href^="#"]').forEach(link => {
        const active = link.getAttribute('href') === `#${item.id}`;
        link.classList.toggle('scroll-current', active);
        if (active) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      });
    }
  };
  if (tracked.length && 'IntersectionObserver' in window) {
    const stepObserver = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => {
        const mid = window.innerHeight * .48;
        return Math.abs(a.boundingClientRect.top + a.boundingClientRect.height/2 - mid) - Math.abs(b.boundingClientRect.top + b.boundingClientRect.height/2 - mid);
      })[0];
      if (visible) updateTrackedSection(visible.target);
    }, { threshold:[.1,.25,.5,.75], rootMargin:'-25% 0px -25% 0px' });
    tracked.forEach(item => stepObserver.observe(item));
    updateTrackedSection(tracked[0]);
  }

  const curiosityItems = [...doc.querySelectorAll('.curiosity-timeline-item')];
  const curiosityTrack = doc.querySelector('.curiosity-scroll-track');
  if (curiosityItems.length) {
    const currentNumber = doc.getElementById('curiosity-current-number');
    const currentTitle = doc.getElementById('curiosity-current-title');
    const progressFill = doc.getElementById('curiosity-progress-fill');
    let activeTimelineIndex = -1;
    const setTimelineStep = index => {
      index = Math.max(0,Math.min(curiosityItems.length - 1,index));
      if (activeTimelineIndex === index) return;
      activeTimelineIndex = index;
      const item = curiosityItems[index];
      curiosityItems.forEach((step,i) => {
        step.classList.toggle('is-current',i === index);
        if (i === index) step.setAttribute('aria-current','step');
        else step.removeAttribute('aria-current');
      });
      if (currentNumber) currentNumber.textContent = item.dataset.step;
      if (currentTitle) currentTitle.textContent = currentLanguage === 'en' ? (item.dataset.titleEn || item.dataset.title) : item.dataset.title;
      if (progressFill) {
        if (window.matchMedia('(max-width: 767px)').matches) progressFill.style.width = `${((index + 1) / curiosityItems.length) * 100}%`;
        else progressFill.style.height = `${((index + 1) / curiosityItems.length) * 100}%`;
      }
    };
    const usePinnedTimeline = curiosityTrack && !reduceMotion;
    if (usePinnedTimeline) {
      curiosityTrack.classList.add('is-scroll-story');
      curiosityTrack.style.setProperty('--timeline-step-count',curiosityItems.length);
      const updateTimelineFromScroll = () => {
        const section = curiosityTrack.querySelector('.curiosity-timeline');
        if (!section) return;
        const rect = curiosityTrack.getBoundingClientRect();
        const stickyTop = Number.parseFloat(getComputedStyle(section).top) || 50;
        const travel = Math.max(1,curiosityTrack.offsetHeight - section.offsetHeight);
        const progress = Math.max(0,Math.min(1,(-rect.top + stickyTop) / travel));
        setTimelineStep(Math.min(curiosityItems.length - 1,Math.floor(progress * curiosityItems.length)));
      };
      let timelineFrame = 0;
      const queueTimelineUpdate = () => {
        if (timelineFrame) return;
        timelineFrame = requestAnimationFrame(() => { timelineFrame = 0; updateTimelineFromScroll(); });
      };
      window.addEventListener('scroll',queueTimelineUpdate,{passive:true});
      window.addEventListener('resize',queueTimelineUpdate,{passive:true});
      updateTimelineFromScroll();
    } else if ('IntersectionObserver' in window) {
      const timelineObserver = new IntersectionObserver(entries => {
        const current = entries.filter(entry => entry.isIntersecting).sort((a,b) => {
          const mid = window.innerHeight * .48;
          return Math.abs(a.boundingClientRect.top + a.boundingClientRect.height/2 - mid) - Math.abs(b.boundingClientRect.top + b.boundingClientRect.height/2 - mid);
        })[0];
        if (current) setTimelineStep(curiosityItems.indexOf(current.target));
      }, {threshold:[.2,.4,.65],rootMargin:'-28% 0px -28% 0px'});
      curiosityItems.forEach(item => timelineObserver.observe(item));
    }
  }

  const contactForm = doc.getElementById('formulario-contacto');
  const contactToggle = doc.querySelector('.contact-button[aria-controls="formulario-contacto"]');
  if (contactForm && contactToggle) {
    const contactCollapse = window.bootstrap?.Collapse
      ? window.bootstrap.Collapse.getOrCreateInstance(contactForm,{toggle:false})
      : null;
    let pendingContactToggle = false;
    let scrollBackToContact = false;
    const scrollContactIntoView = (target,block = 'start') => {
      window.requestAnimationFrame(() => target.scrollIntoView({
        behavior:reduceMotion ? 'auto' : 'smooth',
        block
      }));
    };
    contactToggle.addEventListener('click',() => {
      if (contactForm.classList.contains('collapsing')) {
        pendingContactToggle = !pendingContactToggle;
        return;
      }
      const willClose = contactForm.classList.contains('show');
      scrollBackToContact = willClose;
      if (contactCollapse) {
        contactCollapse.toggle();
      } else {
        const willOpen = !willClose;
        contactForm.classList.toggle('show',willOpen);
        contactToggle.setAttribute('aria-expanded',String(willOpen));
        if (willOpen) scrollContactIntoView(contactForm);
        else scrollContactIntoView(contactToggle,'center');
      }
    });
    contactForm.addEventListener('shown.bs.collapse', () => {
      contactToggle.setAttribute('aria-expanded','true');
      if (pendingContactToggle) {
        pendingContactToggle = false;
        scrollBackToContact = true;
        contactCollapse.hide();
        return;
      }
      scrollContactIntoView(contactForm);
    });
    contactForm.addEventListener('hidden.bs.collapse',() => {
      contactToggle.setAttribute('aria-expanded','false');
      if (pendingContactToggle) {
        pendingContactToggle = false;
        scrollBackToContact = false;
        contactCollapse.show();
        return;
      }
      if (scrollBackToContact) {
        scrollBackToContact = false;
        scrollContactIntoView(contactToggle,'center');
      }
    });
  }

  let queued = false;
  const updateTopProgress = () => {
    const max = root.scrollHeight - window.innerHeight;
    topFill.style.width = `${max > 0 ? Math.min(100,window.scrollY/max*100) : 0}%`;
    queued = false;
  };
  window.addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(updateTopProgress);
  }, {passive:true});
  window.addEventListener('resize', updateTopProgress, {passive:true});
  updateTopProgress();

  const languageToggle = doc.getElementById('languageToggle');
  languageToggle?.addEventListener('click',() => {
    const nextLanguage = currentLanguage === 'en' ? 'pt' : 'en';
    applyLanguage(nextLanguage);
    try { window.localStorage.setItem('portfolio-language',nextLanguage); } catch {}
    doc.dispatchEvent(new Event('portfolio-language-change'));
  });
})();



