(() => {
  const doc = document;
  const root = doc.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  const revealSelector = '.hero-copy,.portrait-frame,.section-heading,.about-lead,.info-panel,.skills-showcase-heading,.curiosity-timeline-heading,.curiosity-timeline-current,.skill-card,.project-card,.contact-panel,.contact-form-wrap,.social-buttons,.detail-hero,.facts,.story-grid article,.result-panel,.detail-bottom';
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
      if (item.matches('.skill-card,.project-card,.story-grid article')) item.style.setProperty('--reveal-delay', `${Math.min(siblingIndex,4)*65}ms`);
      revealObserver.observe(item);
    });
  }

  const storyItems = doc.querySelectorAll('.project-page .story-grid article');
  const indexSections = doc.querySelectorAll('main > section[id]');
  const tracked = storyItems.length ? [...storyItems] : [...indexSections];
  const updateGuide = (item, index) => {
    if (!item) return;
    tracked.forEach(target => target.classList.toggle('is-scroll-active', target === item));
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
