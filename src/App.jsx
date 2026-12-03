import { useEffect, useRef, useState } from 'react';
import { useTypewriter } from './hooks/useTypewriter';
import { skills, skillGroups, certifications, experience, projects, contactLinks, education, tech } from './data/portfolioData';

const roles = ['Software Developer', 'Data Scientist', 'AI/ML Engineer', 'AI Enthusiast', 'IoT Builder'];
const chapters = ['Teaching code to kids', '7,000+ records, one question', 'Sensors that talk back', 'Turning data into decisions'];
const img = (p) => encodeURI(p);

function Reveal({ children, className = '', as: T = 'div', ...rest }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), o.disconnect()), { threshold: 0.15 });
    o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return <T ref={ref} className={`rv ${on ? 'in' : ''} ${className}`} {...rest}>{children}</T>;
}

function Count({ to, suffix = '' }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      o.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min((t - t0) / 1400, 1);
        setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    o.observe(ref.current);
    return () => o.disconnect();
  }, [to]);
  return <strong ref={ref}>{n.toLocaleString()}{suffix}</strong>;
}

function Boot({ done, onSkip }) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setP((v) => Math.min(v + 2, 100)), 70);
    return () => clearInterval(id);
  }, []);
  const ch = Math.min(Math.floor(p / 25), 3);
  return (
    <div className={`boot ${done ? 'done' : ''}`} style={{ '--p': p + '%' }}>
      <span className="ch">CH.0{ch + 1} / 04 · booting fabiano.exe · {p}%</span>
      <h2 key={ch} style={{ animation: 'up2 .5s' }}>{chapters[ch]}</h2>
      <div className="bar"><i /></div>
      <button onClick={onSkip}>Skip the story ↓</button>
    </div>
  );
}

const wmo = (c) =>
  c === 0 ? ['☀️', 'Clear'] : c <= 3 ? ['⛅', 'Partly cloudy'] : c <= 48 ? ['🌫️', 'Foggy'] :
  c <= 57 ? ['🌦️', 'Drizzle'] : c <= 67 ? ['🌧️', 'Rain'] : c <= 77 ? ['❄️', 'Snow'] :
  c <= 82 ? ['🌧️', 'Showers'] : ['⛈️', 'Thunderstorm'];

function LiveWidget() {
  const [now, setNow] = useState(new Date());
  const [w, setW] = useState(null);
  const [state, setState] = useState('idle');
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const load = () => {
    if (!navigator.geolocation) return setState('error');
    setState('loading');
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current=temperature_2m,weather_code`;
          const d = await (await fetch(url)).json();
          setW({ t: Math.round(d.current.temperature_2m), c: d.current.weather_code });
          setState('ok');
        } catch {
          setState('error');
        }
      },
      () => setState('error'),
      { timeout: 8000 }
    );
  };
  const [icon, label] = w ? wmo(w.c) : [];
  return (
    <div className="live mono">
      <span>🕒 {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
      <span>
        {state === 'ok' ? `${icon} ${w.t}°C · ${label}` :
         state === 'loading' ? 'Checking weather...' :
         state === 'error' ? 'Weather unavailable' :
         <button onClick={load}>Show my weather</button>}
      </span>
    </div>
  );
}

function Simulator() {
  const [st, setSt] = useState('idle');
  const [ms, setMs] = useState(null);
  const [best, setBest] = useState(null);
  const t0 = useRef(0);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const click = () => {
    if (st === 'idle' || st === 'done' || st === 'early') {
      setSt('wait');
      timer.current = setTimeout(() => { t0.current = performance.now(); setSt('go'); }, 1200 + Math.random() * 2800);
    } else if (st === 'wait') {
      clearTimeout(timer.current); setSt('early');
    } else if (st === 'go') {
      const r = Math.round(performance.now() - t0.current);
      setMs(r); setBest((b) => (b === null ? r : Math.min(b, r))); setSt('done');
    }
  };
  const rank = ms === null ? '' : ms < 200 ? 'Lightning fast ⚡' : ms < 250 ? 'Faster than average' : ms < 320 ? 'Average human' : 'Time for a coffee ☕';
  const msg = { idle: 'Click to start', wait: 'Wait for green...', go: 'CLICK NOW!', early: 'Too early! Click to retry', done: `${ms} ms · click to retry` }[st];
  return (
    <Reveal className="card rt">
      <button className={`pad ${st}`} onClick={click}>{msg}</button>
      <div className="rtinfo">
        <span className="mono">Last: {ms ?? '--'} ms</span>
        <span className="mono">Best: {best ?? '--'} ms</span>
        <span className="mono">{rank}</span>
      </div>
      <p className="mono">The average human reaction time is around 250 ms. How fast are you?</p>
    </Reveal>
  );
}

export default function App() {
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const rail = useRef(null);
  const role = useTypewriter(roles);
  const api = `{\n  "name": "Fabiano Salmaen Intama",\n  "major": "Computer Science",\n  "focus": ["Data", "AI/ML", "Software"],\n  "school": "Binus University",\n  "status": "open to work"\n}`;
  const [typed, setTyped] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 3700);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!ready) return;
    let i = 0;
    const id = setInterval(() => { i += 2; setTyped(api.slice(0, i)); if (i >= api.length) clearInterval(id); }, 24);
    return () => clearInterval(id);
  }, [ready]);
  useEffect(() => {
    const move = (e) => document.documentElement.style.setProperty('--x', e.clientX + 'px') || document.documentElement.style.setProperty('--y', e.clientY + 'px');
    const sc = () => {
      setScrolled(scrollY > 40);
      const h = document.documentElement;
      h.style.setProperty('--p', (scrollY / (h.scrollHeight - innerHeight)) * 100 + '%');
    };
    addEventListener('mousemove', move); addEventListener('scroll', sc);
    return () => { removeEventListener('mousemove', move); removeEventListener('scroll', sc); };
  }, []);
  useEffect(() => {
    const el = rail.current;
    const fx = () => {
      const mid = el.scrollLeft + el.clientWidth / 2;
      [...el.children].forEach((c) => {
        const d = Math.min(Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) / el.clientWidth, 1);
        c.style.setProperty('--s', 1 - d * 0.1); c.style.setProperty('--o', 1 - d * 0.45);
      });
    };
    fx(); el.addEventListener('scroll', fx, { passive: true }); addEventListener('resize', fx);
    return () => { el.removeEventListener('scroll', fx); removeEventListener('resize', fx); };
  }, []);

  const months = 12;
  const nav = ['home', 'about', 'experience', 'work', 'skills', 'certifications', 'game', 'contact'];
  const doneCode = typed.split('\n');

  return (
    <>
      <div className="prog" /><div className="glow" />
      <Boot done={ready} onSkip={() => setReady(true)} />
      <nav className={scrolled ? 's' : ''}>
        <div className="wrap">
          <a href="#home" className="logo">fabiano<b>.</b>dev</a>
          <ul>{nav.slice(1).map((n) => <li key={n}><a href={`#${n}`}>{n[0].toUpperCase() + n.slice(1)}</a></li>)}</ul>
        </div>
      </nav>

      <main>
        <section id="home">
          <div className="wrap hero-grid">
            <div>
              <span className="pill mono"><i className="dot" /> Open to new opportunities</span>
              {ready && <h1><span><i>Fabiano</i></span><span><i>Salmaen</i></span><span><i>Intama</i></span></h1>}
              <p className="role">{role}<span className="cur" /></p>
              <p className="lead">Computer Science background with hands-on experience in software development, data analysis and IoT, building practical solutions from idea to deployment.</p>
              <div className="btns">
                <a className="btn p" href="#work">View my projects</a>
                <a className="btn" href="#contact">Get in touch</a>
              </div>
              <LiveWidget />
            </div>
            <div className="code" aria-hidden="true">
              <span className="h">GET /v1/fabiano → 200 OK</span>
              {doneCode.map((l, i) => <div key={i}>{l.replace(/"([^"]+)":/, '<k>$1</k>:').split(/<k>|<\/k>/).map((s, j) => (j === 1 ? <span className="k" key={j}>"{s}"</span> : <span className={l.includes(':') && j === 2 ? 'v' : ''} key={j}>{s}</span>))}</div>)}
              <span className="cur" />
            </div>
          </div>
        </section>

        <div className="mq" aria-hidden="true"><div>{[...tech, ...tech, ...tech, ...tech].map((t, i) => <span key={i}><b>✳</b> {t}</span>)}</div></div>

        <section id="about">
          <div className="wrap about">
            <Reveal className="photo"><span className="scan" /><img src={img('/images/ProfPic.jpg')} alt="Fabiano Salmaen Intama" /></Reveal>
            <Reveal>
              <span className="mono">About</span>
              <h2>Building things that work.</h2>
              <p>Software, data and hardware all meet in what I build: from REST APIs with Node.js and PostgreSQL, to machine learning analysis, to IoT devices built on ESP32. I like taking a problem from idea to a working solution, and I keep learning by shipping real projects. Having taught coding to over 120 students, I'm also comfortable explaining technical ideas clearly.</p>
              <p style={{ marginTop: 14 }}>{education.degree} at {education.school}, {education.focus}. {education.period}.</p>
            </Reveal>
          </div>
          <div className="wrap">
            <Reveal className="stats">
              <div><Count to={120} suffix="+" /><span className="mono">Student Taught</span></div>
              <div><Count to={1} /><span className="mono">IEEE Published Paper</span></div>
              <div><Count to={skillGroups.filter((g) => g.title !== 'Languages').reduce((n, g) => n + g.items.length, 0)} /><span className="mono">core skills</span></div>
              <div><Count to={months} /><span className="mono">months teaching code</span></div>
            </Reveal>
          </div>
        </section>

        <section id="experience">
          <div className="wrap">
            <Reveal><span className="mono">Experience</span><h2>Career log</h2></Reveal>
            {experience.map((x) => (
              <Reveal key={x.title}>
                <div className="axis mono"><span>2025</span><span>2026</span></div>
                <div className="track"><i style={{ '--l': '0%', '--w': '100%' }} /></div>
                <div className="card">
                  <span className="mono">{x.company} · {x.period}</span>
                  <h3>{x.title}</h3>
                  <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="work" style={{ paddingInline: 0 }}>
          <div className="wrap"><Reveal><span className="mono">Work</span><h2>Selected projects</h2><p className="lead">Scroll sideways. The project in the middle comes into focus.</p></Reveal></div>
          <div className="rail" ref={rail}>
            {projects.map((p) => (
              <article className="pj" key={p.title}>
                <div className="im"><img src={img(p.image)} alt={p.title} loading="lazy" /></div>
                <div className="b">
                  <h3>{p.title}</h3><p>{p.description}</p>
                  <div className="l">{p.links.map((l) => <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills">
          <div className="wrap">
            <Reveal><span className="mono">Skills</span><h2>What I bring</h2></Reveal>
            {skillGroups.map((g) => (
              <Reveal key={g.title}>
                <h3 className="grp">{g.title}</h3>
                <div className="mods">{g.items.map((s) => <div className="mod" key={s}>{s}</div>)}</div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="certifications">
          <div className="wrap">
            <Reveal><span className="mono">Certifications</span><h2>Credentials</h2></Reveal>
            <Reveal className="certs">
              {certifications.map((c) => (
                <div className="card" key={c.title}>
                  <span className="mono">{c.issuer} · {c.year}</span>
                  <h3>{c.title}</h3>
                  {c.url && <a className="lnk" href={c.url} target="_blank" rel="noopener noreferrer">View credential ↗</a>}
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        <section id="simulator">
          <div className="wrap">
            <Reveal><span className="mono">Game</span><h2>Think you're fast?</h2><p className="lead">Test your reaction time. Wait for the box to turn green, then click as fast as you can.</p></Reveal>
            <Simulator />
          </div>
        </section>

        <section id="contact">
          <div className="wrap">
            <Reveal>
              <span className="mono">Contact</span>
              <p className="big">Let's build something together.</p>
              <p className="lead" style={{ marginTop: 18 }}>I'm always open to discussing new projects, creative ideas, or opportunities to be part of an ambitious vision.</p>
              <div className="links">{contactLinks.map((l) => <a key={l.label} href={l.url} target={l.url.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{l.label}</a>)}</div>
            </Reveal>
          </div>
        </section>
      </main>
      <footer><div className="wrap mono">© {new Date().getFullYear()} Fabiano Salmaen Intama. All rights reserved.</div></footer>
    </>
  );
}
