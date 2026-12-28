// Portfolio · v2 — Mohamed Shehata-inspired (light mode)
// Centered dark pill nav · massive grotesque hero · B&W portrait · iconographic contact list

const Portfolio = (() => {
  const D = window.PORTFOLIO_DATA;
  const { useEffect, useState, useRef } = React;

  // Fixed design tokens (formerly adjustable via a design-time tweaks panel)
  const THEME = {
    accent: '#71716a',
    font: { stack: "'Archivo', system-ui, sans-serif", weight: '800' },
    palette: { paper: '#f5f5f3', paper2: '#e6e6e1', ink: '#111111', ink2: '#26261f', ink3: '#44443f', muted: '#71716a', line: 'rgba(17,17,17,0.10)', lineStrong: 'rgba(17,17,17,0.22)', pill: '#111111', pillFg: '#e9e9e6' },
    rotorWidth: 2100
  };

  // Intrinsic image sizes (used for width/height attributes to reserve aspect ratio)
  const IMG_DIMS = {
    'images/VoloCity_Aircraft_Flying_in_Bruchsal.webp': [1920, 1080],
    'images/compoundheli.webp': [862, 459],
    'images/praneet-headshot.webp': [600, 800],
    'images/praneet-simulator.webp': [1620, 1438],
    'images/quad-testbench-1.webp': [1080, 1920],
    'images/quad-testbench-3.webp': [1920, 1080],
    'images/rotor-isolated-hd.webp': [1435, 1391],
    'images/synchropter-rescue.webp': [1920, 986],
    'images/uh60b.webp': [1920, 1115],
    'images/volocity-closeup.webp': [1920, 1440],
    'images/volocity-shadow.webp': [1920, 1833],
    'images/volocity-vertiport.webp': [1920, 1440],
    'images/xpro.webp': [1920, 1280],
    'images/xr-ground-control-station.webp': [1920, 1115],
    'images/midnight-cutout.webp': [1642, 521],
    'images/volocity-cutout.webp': [1569, 472]
  };
  const dims = (src) => {
    const d = IMG_DIMS[src];
    return d ? { width: d[0], height: d[1] } : {};
  };

  const prefersReducedMotion = () =>
  !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const HERO_LINE = {
    head: <>Designing how new aircraft <span className="accent">fly</span></>,
    lede: <>I'm an aerospace engineer with a deep passion for aviation, building the <span className="accent-soft">flight dynamics models</span>, <span className="accent-soft">control laws</span> and <span className="accent-soft">engineering simulators</span> that take VTOL aircraft from clean-sheet design to certified flight. A decade across rotorcraft research, real-time simulation and flight test.</>
  };

  const SECTIONS = [
  ['top', 'About'],
  ['practice', 'Expertise'],
  ['stack', 'Skills'],
  ['work', 'Projects'],
  ['research', 'Research'],
  ['writing', 'Writing']];


  // Scroll-spy
  function useScrollSpy(ids) {
    const [active, setActive] = useState(ids[0]);
    useEffect(() => {
      const onScroll = () => {
        const top = window.scrollY + 240;
        let curr = ids[0];
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= top) curr = id;
        }
        setActive(curr);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      return () => window.removeEventListener('scroll', onScroll);
    }, []);
    return active;
  }

  // Reveal on scroll
  function Reveal({ children, delay = 0, as: Tag = 'div', className = '', style = {} }) {
    const ref = useRef(null);
    const [shown, setShown] = useState(false);
    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {setShown(true);io.disconnect();}
      }, { threshold: 0.04, rootMargin: '0px 0px -60px 0px' });
      io.observe(el);
      return () => io.disconnect();
    }, []);
    return (
      <Tag ref={ref} className={`${className} pf-reveal ${shown ? 'is-shown' : ''}`}
      style={{ ...style, transitionDelay: `${delay}ms` }}>
        {children}
      </Tag>);

  }

  // Slideshow: auto-rotates between images with crossfade.
  // Pauses while hovered or focused, and can be paused outright with the toggle.
  function Slideshow({ images, alt = '', interval = 4500 }) {
    const [idx, setIdx] = useState(0);
    const [hold, setHold] = useState(false);
    const [stopped, setStopped] = useState(() => prefersReducedMotion());
    const paused = hold || stopped;
    useEffect(() => {
      if (!images || images.length < 2 || paused) return;
      const id = setInterval(() => {
        setIdx((i) => (i + 1) % images.length);
      }, interval);
      return () => clearInterval(id);
    }, [images, interval, paused]);
    return (
      <div className="pf-fp-slides"
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
        {images.map((src, i) =>
        <img
          key={src}
          src={src}
          {...dims(src)}
          loading="lazy"
          decoding="async"
          alt={i === idx ? `${alt} (image ${i + 1} of ${images.length})` : ''}
          className={`pf-fp-slide ${i === idx ? 'is-on' : ''}`}
          aria-hidden={i !== idx} />

        )}
        <div className="pf-fp-slide-dots">
          {images.map((_, i) =>
          <button
            key={i}
            type="button"
            className={`pf-fp-slide-dot ${i === idx ? 'is-on' : ''}`}
            aria-label={`Show image ${i + 1} of ${images.length}`}
            aria-pressed={i === idx}
            onClick={() => setIdx(i)} />

          )}
          <button
            type="button"
            className="pf-fp-slide-toggle"
            aria-label={stopped ? 'Play slideshow' : 'Pause slideshow'}
            onClick={() => setStopped((s) => !s)}>
            {stopped ?
            <svg aria-hidden="true" focusable="false" viewBox="0 0 12 12"><path d="M3 1.5v9l7.5-4.5z" fill="currentColor" /></svg> :
            <svg aria-hidden="true" focusable="false" viewBox="0 0 12 12"><path d="M3 1.5h2v9H3zM7 1.5h2v9H7z" fill="currentColor" /></svg>}
          </button>
        </div>
      </div>);

  }

  // Icons (stroke, line, minimalist — match the reference)
  const Icon = {
    phone: () =>
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.57 2.81.7a2 2 0 0 1 1.72 2.03Z" />
      </svg>,

    mail: () =>
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </svg>,

    linkedin: () =>
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>,

    map: () =>
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>,

    scholar: () =>
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 9 12 4 2 9l10 5 10-5Z" />
        <path d="M6 11v5a6 6 0 0 0 12 0v-5" />
      </svg>,

    download: () =>
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" style={{ width: "40px", height: "40px" }}>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <path d="M7 10l5 5 5-5" />
        <path d="M12 15V3" />
      </svg>

  };

  function Navbar() {
    const active = useScrollSpy([...SECTIONS.map((s) => s[0]), 'contact']);
    const [menuOpen, setMenuOpen] = useState(false);
    const click = (id) => (e) => {
      e.preventDefault();
      setMenuOpen(false);
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: y, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
    };
    return (
      <nav className={`pf-navbar ${menuOpen ? 'is-open' : ''}`} aria-label="Main">
        <div className="pf-navbar-menu" id="pf-navbar-menu">
          {SECTIONS.map(([id, name]) =>
          <a key={id} href={`#${id}`} onClick={click(id)}
          className={`pf-navbar-menu-link ${active === id ? 'is-active' : ''}`}>{name}</a>
          )}
          <a href="#contact" onClick={click('contact')} className="pf-navbar-menu-link pf-navbar-menu-cta">Contact</a>
        </div>
        <div className="pf-navbar-bar" style={{ justifyContent: "center", alignItems: "center" }}>
          <a href="#top" onClick={click('top')} className="pf-navbar-brand">
            Praneet Vayalali
          </a>
          <div className="pf-navbar-links">
            {SECTIONS.map(([id, name]) =>
            <a key={id} href={`#${id}`} onClick={click(id)}
            className={`pf-navbar-link ${active === id ? 'is-active' : ''}`}>{name}</a>
            )}
          </div>
          <a href="#contact" onClick={click('contact')} className={`pf-navbar-cta ${active === 'contact' ? 'is-active' : ''}`}>Contact</a>
          <button type="button" className="pf-navbar-burger"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-controls="pf-navbar-menu"
          aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>);

  }

  const HERO_STOPS = [
    { key: 'rpi', t: '2016–21', n: 'PhD · Rensselaer Polytechnic Institute · NY', label: 'compound helicopter drawing' },
    { key: 'volo', t: '2021–26', n: 'Volocopter Technologies · Flight Science · DE', label: 'VoloCity' },
    { key: 'archer', t: '2026–', n: 'Archer Aviation · GNC · DE', now: true, label: 'Archer Midnight' }
  ];

  // Hero background: cut-out aircraft that take turns, plus a drawing shown only from its timeline stop.
  const HERO_LAYERS = [
    { key: 'archer', src: 'images/midnight-cutout.webp', aircraft: true },
    { key: 'volo', src: 'images/volocity-cutout.webp', aircraft: true },
    { key: 'rpi', src: 'images/compoundheli.webp' }
  ];
  const HERO_ROTATION = ['archer', 'volo'];
  const HERO_ROTATE_MS = 5000;

  function Hero() {
    const line = HERO_LINE;
    const [pick, setPick] = useState('');
    // Midnight and VoloCity take turns every 5 s. Holds while a timeline stop is hovered or focused.
    const [turn, setTurn] = useState(0);
    const [stopped, setStopped] = useState(() => prefersReducedMotion());
    useEffect(() => {
      if (pick || stopped) return;
      const id = setInterval(() => setTurn((i) => (i + 1) % HERO_ROTATION.length), HERO_ROTATE_MS);
      return () => clearInterval(id);
    }, [pick, stopped]);
    const shown = pick || HERO_ROTATION[turn];
    return (
      <section id="top" className="pf-hero">
        <div className="pf-hero-bg" aria-hidden="true">
          {HERO_LAYERS.map((l) =>
          <img key={l.key} className={`pf-hero-layer pf-hero-layer--${l.key}${l.aircraft ? ' pf-hero-aircraft' : ''}${shown === l.key ? ' is-on' : ''}`} src={l.src} {...dims(l.src)} alt="" />
          )}
        </div>
        <Reveal>
          <h1 className="pf-display">{line.head}</h1>
        </Reveal>

        <Reveal delay={80}>
          <p className="pf-hero-role">Senior Guidance, Navigation &amp; Control Engineer<span className="pf-hero-role-at"> · Archer Aviation · Munich</span></p>
        </Reveal>

        <Reveal delay={140}>
          <p className="pf-hero-lede">{line.lede}</p>
        </Reveal>

        <Reveal delay={260} className="pf-timeline">
          {HERO_STOPS.map((st) => {
            const inner = <><span className="pf-timeline-dot"></span><span className="pf-timeline-t">{st.t}</span><span className="pf-timeline-n">{st.n}</span></>;
            const cls = `pf-timeline-node${st.now ? ' is-now' : ''}${shown === st.key ? ' is-shown' : ''}`;
            return (
              <button key={st.key} type="button" className={cls} aria-pressed={shown === st.key}
                aria-label={`${st.t}, ${st.n}. Show the ${st.label} behind the headline`}
                onMouseEnter={() => setPick(st.key)} onMouseLeave={() => setPick('')}
                onFocus={() => setPick(st.key)} onBlur={() => setPick('')}
                onClick={() => setPick(st.key)}>{inner}</button>);
          })}
          <button type="button" className="pf-hero-toggle"
            aria-label={stopped ? 'Play aircraft rotation' : 'Pause aircraft rotation'}
            onClick={() => setStopped((x) => !x)}>
            {stopped ?
            <svg aria-hidden="true" focusable="false" viewBox="0 0 12 12"><path d="M3 1.5v9l7.5-4.5z" fill="currentColor" /></svg> :
            <svg aria-hidden="true" focusable="false" viewBox="0 0 12 12"><path d="M3 1.5h2v9H3zM7 1.5h2v9H7z" fill="currentColor" /></svg>}
          </button>
        </Reveal>
      </section>);

  }

  function RotorBg() {
    const ref = useRef(null);
    useEffect(() => {
      let raf = 0;
      const reduce = prefersReducedMotion();
      const update = () => {
        raf = 0; const el = ref.current; if (!el) return;
        if (!reduce) {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          el.style.transform = 'rotate(' + (-(window.scrollY / Math.max(1, max)) * 360) + 'deg)';
        }
        const wrap = el.parentElement;
        const show = window.scrollY > window.innerHeight * 0.5;
        wrap.style.opacity = show ? '' : '0';
      };
      const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => { window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf); };
    }, []);
    return <div className="pf-rotor-bg" aria-hidden="true"><img src="images/rotor-isolated-hd.webp" {...dims('images/rotor-isolated-hd.webp')} loading="lazy" decoding="async" ref={ref} alt=""/></div>;
  }

  // Section heading: the h2 carries the section; the nav already names it,
  // so there is no separate eyebrow label above it.
  function SectionHead({ title, accent, aside }) {
    return (
      <div className="pf-section-head">
        <div>
          <Reveal>
            <h2 className="pf-display-sm">
              {title}{accent && <> <span className="accent">{accent}</span></>}
            </h2>
          </Reveal>
        </div>
        {aside &&
        <Reveal delay={120} className="pf-section-aside">{aside}</Reveal>
        }
      </div>);

  }

  function Capabilities() {
    const cards = [
    {
      kind: 'icon',
      icon:
      <svg aria-hidden="true" focusable="false" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M28 8 L48 28 L28 48 L8 28 Z" />
            <path d="M28 18 L38 28 L28 38 L18 28 Z" />
          </svg>,

      title: 'Flight dynamics',
      body: '6-DOF nonlinear modeling, trim and linearization, system identification - from rotorcraft to multirotor eVTOL.'
    },
    {
      kind: 'photo',
      image: 'images/uh60b.webp',
      alt: 'UH-60 Black Hawk helicopter',
      label: 'Rotorcraft research'
    },
    {
      kind: 'icon',
      icon:
      <svg aria-hidden="true" focusable="false" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="28" cy="28" r="20" />
            <path d="M8 28 Q 28 8 48 28" />
            <path d="M8 28 Q 28 48 48 28" />
            <circle cx="28" cy="28" r="3" fill="currentColor" />
          </svg>,

      title: 'Control law design',
      body: 'Robust, adaptive and control-allocation strategies for fault-tolerant and redundant flight control systems.'
    },
    {
      kind: 'icon',
      icon:
      <svg aria-hidden="true" focusable="false" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <rect x="8" y="14" width="40" height="28" rx="3" />
            <path d="M16 22 H40 M16 28 H32 M16 34 H28" />
            <circle cx="44" cy="36" r="6" fill="currentColor" />
          </svg>,

      title: 'Simulation & V&V',
      body: 'Engineering simulators - fixed-base and motion-based with mixed reality - with SIL/HIL integration, validated against flight test.'
    },
    {
      kind: 'photo',
      image: 'images/praneet-simulator.webp',
      alt: 'Praneet Vayalali at an engineering flight simulator',
      label: 'At the simulator'
    },
    {
      kind: 'icon',
      icon:
      <svg aria-hidden="true" focusable="false" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 44 L14 22 L28 12 L42 22 L42 44" />
            <path d="M22 44 V32 H34 V44" />
            <circle cx="28" cy="24" r="2" fill="currentColor" />
          </svg>,

      title: 'Certification',
      body: 'EASA SC-VTOL · MOC-2 (VTOL.2500(b)) · DO-178C · ARP 4754A - built into the development process.'
    }];

    return (
      <section id="practice" className="pf-section pf-cap-section">
        <RotorBg />
        <SectionHead title="Flight dynamics, control" accent="& simulation" />
        <div className="pf-cap-grid">
          {cards.map((c, i) =>
          <Reveal key={i} delay={i * 60} className={`pf-cap-card pf-cap-kind-${c.kind}`}>
              {c.kind === 'icon' ?
            <>
                  <div className="pf-cap-iconel">{c.icon}</div>
                  <h3 className="pf-cap-title">{c.title}</h3>
                  <p className="pf-cap-body" style={{ fontSize: "20px" }}>{c.body}</p>
                </> :

            <>
                  <img src={c.image} {...dims(c.image)} loading="lazy" decoding="async" alt={c.alt} />
                  <span className="pf-cap-label">{c.label}</span>
                </>
            }
            </Reveal>
          )}
        </div>
      </section>);

  }

  function Work() {
    const projects = [
    {
      tag: 'VOLOCOPTER · 2021–26',
      tagColor: 'accent',
      icon:
      <svg aria-hidden="true" focusable="false" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M28 8 L44 22 L28 36 L12 22 Z" />
            <path d="M28 36 V48" />
            <path d="M20 48 H36" />
          </svg>,

      title: 'VoloCity & XPro flight simulators',
      sub: 'Engineering Simulation · Certification toward EASA SC-VTOL',
      body: [
      'Engineering simulators across fixed-base dome and motion-based mixed-reality platforms: flight dynamics models, SIL/HIL integration of avionics, V&V against bench and flight test data, and the development process under EASA MOC-2 SC-VTOL (MOC4 VTOL.2500(b)).',
      'Planning and coordination of simulator development to support aircraft design and certification. Predictive handling-qualities, aeroelastic and aeroservoelastic stability analysis for notch-filter design and safety-of-flight evidence.'],

      image: 'images/VoloCity_Aircraft_Flying_in_Bruchsal.webp',
      images: ['images/VoloCity_Aircraft_Flying_in_Bruchsal.webp', 'images/xpro.webp'],
      imageAlt: 'Volocopter VoloCity and XPro eVTOL aircraft',
      cta: { label: 'Learn more about Volocopter', href: 'https://www.volocopter.com' }
    },
    {
      tag: 'VOLOCOPTER · 2026',
      tagColor: 'accent',
      icon:
      <svg aria-hidden="true" focusable="false" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="8" y="14" width="32" height="28" rx="3" />
            <path d="M40 22 L48 16 L48 40 L40 34 Z" fill="currentColor" />
            <circle cx="18" cy="22" r="2" fill="currentColor" />
          </svg>,

      title: 'XR Ground Control Station',
      sub: '4-person team · 1-month prototype → refined product',
      body: [
      'Developed XR ground control station software for precision flight-test point execution within a 4-person team, progressing from a 1-month prototype to a refined implementation.',
      'The station was demonstrated as part of the public VoloCity flight-test campaign. See the clip on LinkedIn.'],

      image: 'images/xr-ground-control-station.webp',
      imageAlt: 'XR ground control station display showing a flight-test corridor over the airfield',
      video: 'https://www.linkedin.com/posts/volocopter_evtol-advancedairmobility-volocopter-activity-7435664822572068864-jeFx',
      cta: { label: 'Watch on LinkedIn', href: 'https://www.linkedin.com/posts/volocopter_evtol-advancedairmobility-volocopter-activity-7435664822572068864-jeFx' }
    },
    {
      tag: 'PERSONAL · IN PROGRESS',
      tagColor: 'green',
      icon:
      <svg aria-hidden="true" focusable="false" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="16" cy="16" r="6" />
            <circle cx="40" cy="16" r="6" />
            <circle cx="16" cy="40" r="6" />
            <circle cx="40" cy="40" r="6" />
            <path d="M20 20 L36 36 M36 20 L20 36" />
            <rect x="24" y="24" width="8" height="8" rx="1.5" fill="currentColor" />
          </svg>,

      title: 'Quadcopter flight-control test bench',
      sub: 'Pixhawk · Raspberry Pi companion computer · PX4 / ROS',
      body: [
      'A small carbon-frame quadcopter I\'m building as a personal flight-control test bench: a Pixhawk autopilot paired with a Raspberry Pi companion computer for onboard compute.',
      'The platform is a sandbox to implement and explore custom flight control laws, trajectory planning, and autonomous flight in GPS-denied environments.'],

      image: 'images/quad-testbench-1.webp',
      images: ['images/quad-testbench-1.webp', 'images/quad-testbench-3.webp'],
      imageAlt: 'Carbon-frame quadcopter flight-control test bench',
      cta: null
    },
    {
      tag: 'PhD · RPI',
      tagColor: 'dark',
      icon:
      <svg aria-hidden="true" focusable="false" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="28" cy="28" r="18" />
            <path d="M10 28 L46 28 M28 10 L28 46" />
            <circle cx="28" cy="28" r="6" fill="currentColor" />
          </svg>,

      title: 'Post-damage control reconfiguration',
      sub: 'Damage-tolerant Fly-by-Wire · UH-60 & Compound Helicopter',
      body: [
      'PhD dissertation at Rensselaer (Prof. Farhan Gandhi) on adaptive and robust fly-by-wire flight control strategies that tolerate degradation of control effectors on VTOL aircraft with redundancy.',
      'Nonlinear flight simulation and ADS-33E handling-qualities analysis on UH-60 Black Hawk and a derivative compound helicopter, published in JAHS and CEAS Aero. Journal.'],

      image: 'images/compoundheli.webp',
      imageAlt: 'Compound helicopter derived from the UH-60 Black Hawk',
      cta: { label: 'Read on Google Scholar', href: D.scholar }
    },
    {
      tag: '3rd Place · VFS 36',
      tagColor: 'accent',
      icon:
      <svg aria-hidden="true" focusable="false" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 44 L20 24 L28 32 L40 16 L48 44 Z" />
            <circle cx="40" cy="14" r="3" />
          </svg>,

      title: 'Extreme-altitude mountain rescue VTOL',
      sub: 'Synchropter design · VFS 36th Student Design Competition · 2018',
      body: [
      'Proposed a synchropter VTOL concept capable of search-and-rescue missions at the summit of Mt. Everest, where only one helicopter has ever landed.',
      'Developed a 6-DOF flight dynamics model and analyzed autonomous dynamics under degraded visual environment, freezing temperatures and thin air. Third place, graduate category.'],

      image: 'images/synchropter-rescue.webp',
      imageAlt: 'Synchropter mountain-rescue VTOL concept design',
      imageFit: 'contain',
      cta: null
    }];

    return (
      <section id="work" className="pf-section pf-fp-section">
        <SectionHead title="Built across" accent="a decade" />
        <div className="pf-fp">
          {projects.map((p, i) =>
          <Reveal key={i} delay={i * 60} className="pf-fp-row">
              <div className={`pf-fp-icon pf-fp-icon-${i % 2 === 0 ? 'a' : 'b'}`}>
                {p.icon}
              </div>
              <div className="pf-fp-body">
                <span className={`pf-fp-tag pf-fp-tag-${p.tagColor}`}>{p.tag}</span>
                <h3>{p.title}</h3>
                <div className="pf-fp-sub" style={{ fontSize: "20px" }}>{p.sub}</div>
                {p.body.map((b, j) => <p key={j} style={{ fontSize: "20px" }}>{b}</p>)}
                {p.cta &&
              <a className="pf-fp-cta" href={p.cta.href}>
                    {p.cta.label}
                  </a>
              }
              </div>
              <div className={`pf-fp-fig${p.imageFit === 'contain' ? ' pf-fp-fig-contain' : ''}`}>
                {p.video ?
              <a href={p.video} target="_blank" rel="noopener" className="pf-fp-fig-link" aria-label={`Watch ${p.title} on LinkedIn`}>
                    <img src={p.image} {...dims(p.image)} loading="lazy" decoding="async" alt={p.imageAlt || ''} />
                  </a> :
              p.images && p.images.length > 1 ?
              <Slideshow images={p.images} alt={p.imageAlt || p.title} /> :

              <img src={p.image} {...dims(p.image)} loading="lazy" decoding="async" alt={p.imageAlt || p.title} />
              }
              </div>
            </Reveal>
          )}
        </div>

      </section>);

  }

  function Research() {
    return (
      <section id="research" className="pf-section">
        <SectionHead
          title="A decade of"
          accent="rotorcraft"
          aside={`${D.research.length} programmes`} />
        <div className="pf-rsx">
          {D.research.map((r, i) =>
          <Reveal key={i} delay={i * 40} className="pf-rsx-row">
              <div className="pf-rsx-when" style={{ fontSize: "18px" }}>{r.when}</div>
              <div className="pf-rsx-body">
                <h3>{r.title}</h3>
                <div className="pf-rsx-sub" style={{ fontSize: "20px" }}>{r.where} · {r.advisor}</div>
              </div>
              <div className="pf-rsx-tag" style={{ fontSize: "18px" }}>{r.role}</div>
            </Reveal>
          )}
        </div>
      </section>);

  }

  // A publication is either a plain citation string or { text, doi }.
  function Pub({ p }) {
    if (typeof p === 'string') return <li>{p}</li>;
    return (
      <li className="pf-pub">
        <span className="pf-pub-text">{p.text}</span>
        {p.doi &&
        <a className="pf-pub-link" href={p.url || `https://doi.org/${p.doi}`} target="_blank" rel="noopener">
            DOI<span className="pf-sr"> {p.doi} (opens in a new tab)</span> <span aria-hidden="true">↗</span>
          </a>
        }
      </li>);

  }

  function Writing() {
    const [open, setOpen] = useState(false);
    const journal = D.publications.journal;
    const conference = D.publications.conference;
    return (
      <section id="writing" className="pf-section">
        <SectionHead
          title="Peer-reviewed"
          accent="work"
          aside={`${journal.length} journal · ${conference.length} conference · ${D.publications.awards.length} awards`} />
        <Reveal>
          <div className="pf-pub-block">
            <div className="pf-pub-hd">
              Journal Articles
              <span className="pf-pub-count">{journal.length}</span>
            </div>
            <ul className="pf-pub-list">
              {journal.map((p, i) => <Pub key={i} p={p} />)}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className="pf-pub-block">
            <div className="pf-pub-hd">
              Conference Proceedings
              <button type="button" className="pf-pub-toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
                {open ? 'Show fewer' : `Show all ${conference.length}`}
              </button>
            </div>
            <ul className="pf-pub-list">
              {(open ? conference : conference.slice(0, 3)).map((p, i) => <Pub key={i} p={p} />)}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={160}>
          <div className="pf-pub-block">
            <div className="pf-pub-hd">
              Awards & Honours
              <span className="pf-pub-count">{D.publications.awards.length}</span>
            </div>
            <ul className="pf-pub-list pf-awd-list">
              {D.publications.awards.map((a, i) =>
              <li key={i}>
                  <span className="pf-awd-yr" style={{ fontSize: "15px" }}>{a.when}</span>
                  <span>{a.what}</span>
                  <span className="pf-awd-where" style={{ fontSize: "15px" }}>{a.where}</span>
                </li>
              )}
            </ul>
          </div>
        </Reveal>
      </section>);

  }

  function Practice() {
    const groups = D.skills;
    return (
      <section id="stack" className="pf-section">
        <SectionHead title="Tools, languages," accent="standards" />
        <Reveal>
          <p className="pf-practice-lede">
            A working list of what I use day-to-day, and a sense of where I focus.
          </p>
        </Reveal>
        <div className="pf-practice">
          <Reveal className="pf-practice-row">
            <div className="pf-practice-k" style={{ fontSize: "20px" }}>Domain</div>
            <div className="pf-practice-v">
              {D.expertise.map((e, i) =>
              <React.Fragment key={e.title}>
                  <span className="pf-practice-tag">{e.title}</span>
                  {i < D.expertise.length - 1 && <span className="pf-practice-sep">·</span>}
                </React.Fragment>
              )}
            </div>
          </Reveal>
          {Object.entries(groups).map(([group, items], gi) =>
          <Reveal key={group} delay={gi * 40} className="pf-practice-row">
              <div className="pf-practice-k" style={{ fontSize: "20px" }}>{group}</div>
              <div className="pf-practice-v">
                {items.map((s, i) =>
              <React.Fragment key={s.name}>
                    <span className="pf-practice-tag">{s.name}</span>
                    {i < items.length - 1 && <span className="pf-practice-sep">·</span>}
                  </React.Fragment>
              )}
              </div>
            </Reveal>
          )}
        </div>
      </section>);

  }

  function CV() {
    return (
      <section id="cv" className="pf-section">
        <SectionHead title="Schools &" accent="theses" aside={`${D.education.length} degrees`} />
        <div className="pf-edu">
          {D.education.map((e, i) =>
          <Reveal key={i} delay={i * 40} className="pf-edu-row">
              <div className="pf-edu-when" style={{ fontSize: "15px", width: "200px" }}>{e.when}</div>
              <div className="pf-edu-body" style={{ padding: "5px" }}>
                <h3 style={{ margin: "0px 0px 6px", padding: "0px" }}>{e.degree}</h3>
                <div className="pf-edu-school" style={{ fontSize: "18px", padding: "0px" }}>{e.school} <span className="pf-muted">· {e.where}</span></div>
                <div className="pf-edu-thesis"><em style={{ fontSize: "15px", padding: "0px" }}>{e.thesis}</em> · {e.advisor}</div>
              </div>
              <div className="pf-edu-gpa">{e.gpa}</div>
            </Reveal>
          )}
        </div>
      </section>);

  }

  function Contact() {
    const back = (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    };
    return (
      <section id="contact" className="pf-section">
        <SectionHead title="Build something that" accent="matters" />
        <div className="pf-contact">
          <Reveal className="pf-contact-portrait">
            <img src="images/praneet-headshot.webp" {...dims('images/praneet-headshot.webp')} loading="lazy" decoding="async" alt="Portrait of Praneet Vayalali" />
            <div className="pf-contact-portrait-cap">Munich · 2026</div>
          </Reveal>
          <Reveal delay={80} className="pf-channels">
            <div className="pf-channels-hd" style={{ fontSize: "20px" }}>Direct channels</div>
            <a href={`mailto:${D.email}`} className="pf-channel">
              <div className="pf-channel-icon"><Icon.mail /></div>
              <div className="pf-channel-body">
                <div className="pf-channel-k" style={{ fontSize: "15px" }}>Email</div>
                <div className="pf-channel-v" style={{ fontSize: "20px" }}>{D.email}</div>
              </div>
            </a>
            <a href={D.linkedin} className="pf-channel">
              <div className="pf-channel-icon"><Icon.linkedin /></div>
              <div className="pf-channel-body">
                <div className="pf-channel-k" style={{ fontSize: "15px" }}>LinkedIn</div>
                <div className="pf-channel-v">linkedin.com/in/praneetvayalali</div>
              </div>
            </a>
            <a href={D.scholar} className="pf-channel">
              <div className="pf-channel-icon"><Icon.scholar /></div>
              <div className="pf-channel-body">
                <div className="pf-channel-k" style={{ fontSize: "15px" }}>Google Scholar</div>
                <div className="pf-channel-v" style={{ fontSize: "20px" }}>scholar.google.com</div>
              </div>
            </a>
            <div className="pf-channel">
              <div className="pf-channel-icon"><Icon.map /></div>
              <div className="pf-channel-body">
                <div className="pf-channel-k" style={{ fontSize: "15px" }}>Location</div>
                <div className="pf-channel-v" style={{ fontSize: "20px" }}>{D.location}</div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="pf-footer">
          <button className="pf-back-top" onClick={back}>
            <span className="pf-back-top-arrow">↑</span>
            <span>Back to top</span>
          </button>
          <div className="pf-footer-meta">
            <span>© {new Date().getFullYear()} Praneet Vayalali</span>
            <span className="pf-footer-credit" title="Hero images: Volocopter GmbH · Archer Aviation · Rotor render: Henry Chervenka" style={{ cursor: "help" }}>Image credits</span>
            <a href={D.linkedin}>LinkedIn ↗</a>
            <a href={D.scholar}>Scholar ↗</a>
            <a href={`mailto:${D.email}`}>Email ↗</a>
          </div>
        </div>
      </section>);

  }

  function Now() {
    return (
      <section className="pf-section" style={{ paddingTop: 60, borderBottom: 'none' }}>
        <SectionHead kicker="Now" title="What I'm" accent="up to" />
        <div className="pf-now">
          <Reveal className="pf-now-row">
            <div className="pf-now-k">Building</div>
            <div className="pf-now-v">XR ground control station and engineering flight simulators for the <em>VoloCity</em> and <em>XPro</em> programmes.</div>
          </Reveal>
          <Reveal delay={40} className="pf-now-row">
            <div className="pf-now-k">At</div>
            <div className="pf-now-v"><a href="https://archer.com">Archer Aviation</a> — Sr. GNC Engineer, from Oct 2026. Previously <a href="https://www.volocopter.com">Volocopter</a>, 2021–2026.</div>
          </Reveal>
          <Reveal delay={80} className="pf-now-row">
            <div className="pf-now-k">Lately</div>
            <div className="pf-now-v">Aeroservoelastic stability for notch-filter design. Handling-qualities flight-test support.</div>
          </Reveal>
          <Reveal delay={120} className="pf-now-row">
            <div className="pf-now-k">Learning</div>
            <div className="pf-now-v">PX4 and ROS on the side. EASA MOC-2 revisions.</div>
          </Reveal>
        </div>
      </section>);

  }

  return function App() {
    useEffect(() => {
      const r = document.documentElement.style;
      r.setProperty('--pf-accent', THEME.accent);
      r.setProperty('--pf-display', THEME.font.stack);
      r.setProperty('--pf-display-weight', THEME.font.weight);
      const p = THEME.palette;
      r.setProperty('--pf-paper', p.paper);
      r.setProperty('--pf-paper-2', p.paper2);
      r.setProperty('--pf-ink', p.ink);
      r.setProperty('--pf-ink-2', p.ink2);
      r.setProperty('--pf-ink-3', p.ink3);
      r.setProperty('--pf-muted', p.muted);
      r.setProperty('--pf-line', p.line);
      r.setProperty('--pf-line-strong', p.lineStrong);
      r.setProperty('--pf-pill', p.pill);
      r.setProperty('--pf-pill-fg', p.pillFg);
      document.body.classList.toggle('theme-industrial', true);
      r.setProperty('--pf-rotor-w', THEME.rotorWidth + 'px');
    }, []);

    return (
      <>
        <a className="pf-skip" href="#main">Skip to content</a>
        <Navbar />
        <main id="main" tabIndex={-1} className="pf-page">
          <Hero />
          <Capabilities />
          <Practice />
          <Work />
          <Research />
          <Writing />
          <CV />
          <Contact />
        </main>
      </>);

  };
})();

window.PortfolioApp = Portfolio;