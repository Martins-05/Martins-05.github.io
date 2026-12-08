(() => {
  const doc = document;
  const root = doc.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

  const guide = doc.createElement('div');
  guide.className = 'scroll-journey';
  guide.setAttribute('aria-hidden', 'true');
  guide.innerHTML = '<span class="scroll-journey-number">01</span><span class="scroll-journey-track"><span></span></span><span class="scroll-journey-label">INÍCIO</span>';
  doc.body.appendChild(guide);
  const guideNumber = guide.querySelector('.scroll-journey-number');
  const guideTrack = guide.querySelector('.scroll-journey-track span');
  const guideLabel = guide.querySelector('.scroll-journey-label');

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
      demo: doc.getElementById('project-inline-demo-text'),
      exampleLabel: doc.getElementById('project-inline-example-label'),
      code: doc.getElementById('project-inline-code')
    };
    const inlineLogos = doc.getElementById('project-inline-logos');
    const inlineSitePreview = doc.getElementById('project-inline-site-preview');
    const inlineFlutterflowVideo = doc.getElementById('project-inline-flutterflow-video');
    const logo = (name,slug) => ({name,src:`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`});
    const projectDetails = [
      {category:'HARDWARE',title:'Diagnóstico, Resolução e Manutenção técnica',lead:'Um exemplo de página para mostrar como analisaste um sistema, encontraste a origem de um problema e definiste uma solução.',logos:[{name:'Hardware',mark:'CHIP'}],exampleLabel:'DIAGNÓSTICO DE REDE',sample:'ipconfig /all\n\nAdaptador Ethernet\nEndereço IPv4 . . . . . : 192.168.1.24\nGateway predefinido . . : 192.168.1.1\n\nVerificar: endereço, gateway e DNS.' ,demo:'[Resume a principal melhoria numa frase] Se conseguires medir o impacto, acrescenta um valor ou uma comparação concreta.'},
      {category:'PROGRAMAÇÃO',title:'Desenvolvimento de um site',lead:'Uma página para apresentar o objetivo do site, as decisões técnicas e a experiência criada para quem o utiliza.',logos:[logo('HTML5','html5'),logo('CSS3','css3'),logo('Bootstrap','bootstrap')],exampleLabel:'COMPONENTE WEB',sample:'<button class="btn btn-primary">\n  Ver projetos\n</button>\n\n.btn-primary {\n  border-radius: 999px;\n}',demo:'Perspetiva do site do ponto de vista do utilizador.'},
      {category:'SISTEMAS',title:'Pensar, Projetar e Executar o algoritmo.',lead:'Um exemplo de página para mostrar como analisaste um sistema, encontraste a origem de um problema e definiste uma solução.',logos:[logo('C','c'),logo('C++','cplusplus'),logo('C#','csharp'),logo('Python','python'),logo('Java','java')],exampleLabel:'ALGORITMO EM C',sample:'#include <stdio.h>\n\nint soma(const int valores[], int n) {\n  int total = 0;\n  for (int i = 0; i < n; i++)\n    total += valores[i];\n  return total;\n}',demo:'Se conseguires medir o impacto, acrescenta um valor ou uma comparação concreta.'},
      {category:'APLICAÇÕES',title:'Aplicações em Java',lead:'Apresenta aqui o objetivo da aplicação, as funcionalidades implementadas e as decisões técnicas do projeto.',logos:[logo('Java','java')],exampleLabel:'EXEMPLO JAVA',sample:'import java.util.List;\n\nint somar(List<Integer> valores) {\n  return valores.stream()\n      .mapToInt(Integer::intValue)\n      .sum();\n}',demo:'[Insere aqui a captura de ecrã ou o resultado principal] Mostra uma funcionalidade que ajude a perceber rapidamente o que a aplicação faz.'},
      {category:'PROGRAMAÇÃO',title:'Algoritmos em Python',lead:'Mostra como transformaste um problema em passos claros e numa solução executável em Python.',logos:[logo('Python','python')],exampleLabel:'EXEMPLO PYTHON',sample:'valores = [12, 7, 18, 4]\nmedia = sum(valores) / len(valores)\n\nprint(f"Média: {media:.1f}")\n# Média: 10.2',demo:'[Insere uma captura do código ou do resultado] Inclui um exemplo de entrada e saída para mostrar o comportamento do algoritmo.'},
      {category:'BASES DE DADOS',title:'Bases de dados em MySQL',lead:'Apresenta a estrutura da base de dados, as consultas desenvolvidas e a forma como os dados são utilizados.',logos:[logo('MySQL','mysql')],exampleLabel:'CONSULTA SQL',sample:'SELECT categoria, COUNT(*) AS total\nFROM produtos\nGROUP BY categoria\nORDER BY total DESC;',demo:'[Insere aqui um diagrama da base de dados ou exemplo SQL] Um esquema simples pode mostrar como as tabelas se relacionam.'},
      {category:'APLICAÇÕES',title:'Aplicações em Flutterflow',lead:'Aplicação desenvolvida com FlutterFlow.',logos:[],exampleLabel:'',sample:'',demo:'Vídeo de demonstração da aplicação.'},
      {category:'APLICAÇÕES',title:'Aplicações em JavaScript',lead:'Projetos e aplicações desenvolvidos com JavaScript.',logos:[logo('JavaScript','javascript')],exampleLabel:'INTERAÇÃO NO NAVEGADOR',sample:'const botao = document.querySelector("#botao");\n\nbotao.addEventListener("click", () => {\n  document.body.classList.toggle("ativo");\n});',demo:'Aplicações web interativas desenvolvidas com JavaScript.'},
    ];
    let selectedProject = null;
    const closeProjectDetails = () => {
      if (!inlinePanel || inlinePanel.hidden) return;
      const flutterflowFrame = inlineFlutterflowVideo?.querySelector('iframe');
      if (flutterflowFrame) flutterflowFrame.src = flutterflowFrame.src;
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
      inlineFields.kicker.textContent = `PROJETO ${String(index + 1).padStart(2,'0')} · ${details.category}`;
      Object.entries(details).forEach(([key,value]) => {
        const field = inlineFields[key === 'sample' ? 'code' : key];
        if (field) field.textContent = value;
      });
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
      if (inlineFlutterflowVideo) inlineFlutterflowVideo.hidden = index !== 6;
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
    let activeDemo = 0;
    let projectSectionSeen = false;
    let demoUpdateQueued = false;
    demoCards.forEach((card,index) => {
      card.setAttribute('aria-roledescription','demonstração');
      if (!demoDotContainer) return;
      const dot = doc.createElement('button');
      dot.type = 'button';
      dot.dataset.demoTarget = String(index);
      dot.setAttribute('aria-label',`Ir para a demonstração ${index+1}`);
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
  if (!tracked.length) guide.remove();
  const updateGuide = (item, index) => {
    if (!item) return;
    tracked.forEach(target => target.classList.toggle('is-scroll-active', target === item));
    doc.querySelectorAll('.project-timeline-nav-link').forEach((link,index) => {
      const active = tracked[index] === item;
      link.classList.toggle('is-active',active);
      if (active) link.setAttribute('aria-current','step');
      else link.removeAttribute('aria-current');
    });
    guideNumber.textContent = String(index + 1).padStart(2, '0');
    guideTrack.style.height = `${((index + 1) / Math.max(tracked.length,1))*100}%`;
    const heading = item.querySelector('.eyebrow,.section-heading .eyebrow');
    if (heading) guideLabel.textContent = heading.textContent.replace(/\s+/g,' ').trim().split('/').pop().trim();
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
      if (visible) updateGuide(visible.target, tracked.indexOf(visible.target));
    }, { threshold:[.1,.25,.5,.75], rootMargin:'-25% 0px -25% 0px' });
    tracked.forEach(item => stepObserver.observe(item));
    updateGuide(tracked[0],0);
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
      if (currentTitle) currentTitle.textContent = item.dataset.title;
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
  if (contactForm) {
    contactForm.addEventListener('shown.bs.collapse', () => {
      window.requestAnimationFrame(() => {
        contactForm.scrollIntoView({behavior:reduceMotion ? 'auto' : 'smooth',block:'start'});
      });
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
})();



