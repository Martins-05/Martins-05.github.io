(() => {
  const doc = document;
  const root = doc.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
    let activeDemo = 0;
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
      activeDemo = Math.max(0,Math.min(index,demoCards.length-1));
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
  if (curiosityItems.length && 'IntersectionObserver' in window) {
    const currentNumber = doc.getElementById('curiosity-current-number');
    const currentTitle = doc.getElementById('curiosity-current-title');
    const progressFill = doc.getElementById('curiosity-progress-fill');
    const timelineObserver = new IntersectionObserver(entries => {
      const current = entries.filter(entry => entry.isIntersecting).sort((a,b) => {
        const mid = window.innerHeight * .48;
        return Math.abs(a.boundingClientRect.top + a.boundingClientRect.height/2 - mid) - Math.abs(b.boundingClientRect.top + b.boundingClientRect.height/2 - mid);
      })[0];
      if (!current) return;
      const item = current.target;
      const index = curiosityItems.indexOf(item);
      curiosityItems.forEach(step => step.classList.toggle('is-current',step === item));
      if (currentNumber) currentNumber.textContent = item.dataset.step;
      if (currentTitle) currentTitle.textContent = item.dataset.title;
      if (progressFill) progressFill.style.height = `${((index + 1) / curiosityItems.length) * 100}%`;
    }, {threshold:[.2,.4,.65],rootMargin:'-28% 0px -28% 0px'});
    curiosityItems.forEach(item => timelineObserver.observe(item));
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
