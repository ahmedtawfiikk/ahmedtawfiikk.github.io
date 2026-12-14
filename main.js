{
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Content ---------- */
  const jobs = [
    { when: 'Dec 2026', role: 'Zonx delivery platform', org: 'Team project, with one other developer', d: 'Laravel, React and PostgreSQL platform for orders, couriers, returns and cash-on-delivery settlements, with database-enforced money rules and CI on every pull request.', now: true },
    { when: '2026 · 2 months', role: 'Software Engineering Intern', org: 'Trainglz LLC', d: 'Completed the Internship 2026 software engineering roadmap, with a hands-on assignment for every track: OOP and design patterns, SQL and PostgreSQL, testing, security and system design. Built a Java and PostgreSQL task tracker across the assignments, including measured index tuning on 500,000 tasks.' },
    { when: '2026', role: 'MR Chemistry e-learning platform', org: 'Freelance project', d: 'Designed, built and launched mr-chemistry.com, a paid e-learning platform with Paymob payments, role-based access and protected video.' },
    { when: 'Sep 2024', role: 'HPC and IT Intern', org: 'TGS (Energy Data and Insights), Cairo', d: 'Configured and maintained HPC cluster environments; supported parallel processing and system optimization.' },
    { when: 'Aug 2024', role: 'Microsoft SQL and API Intern', org: 'ZingHR, Dubai, UAE', d: 'Optimized SQL Server databases and queries; built and integrated RESTful APIs for backend data handling.' },
    { when: 'Jun 2024', role: 'Oracle Database Intern', org: 'MIDOR (Middle East Oil Refinery), Cairo', d: 'Data modeling, PL/SQL, performance tuning, backup and recovery, and SQL query optimization for large systems.' },
    { when: 'Jun 2023', role: 'Full-Stack Development Intern', org: 'WE (Telecom Egypt), Cairo', d: 'Built responsive front-ends with HTML, CSS and JavaScript, and Node.js/Express server apps with REST APIs.' }
  ];

  const tracks = [
    { name: 'Core', items: ['Data structures', 'Algorithms', 'OOP', 'Git', 'Design patterns', 'Clean code and refactoring', 'SQL', 'Networking: TCP, UDP, DNS, HTTP', 'REST API design', 'Docker and Compose', 'Async programming and concurrency'] },
    { name: 'Quality and security', items: ['Unit testing', 'Integration testing', 'E2E testing', 'Authentication vs authorization', 'Password hashing', 'JWT', 'Sessions', 'Input validation', 'Secrets'] },
    { name: 'System design and process', items: ['Microservices vs monolith', 'Scalability', 'Load balancers', 'Reverse proxy', 'Caching', 'CDN', 'CAP theorem', 'Message queues', 'Agile and Scrum', 'CI/CD', 'Jira'] }
  ];

  const skills = [
    { name: 'Languages', items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'PHP', 'C#', 'C++', 'C', 'Dart'] },
    { name: 'Frameworks', items: ['Next.js', 'React', 'Node.js', 'Express', 'Laravel', 'Tailwind CSS', 'Flutter', 'MediaPipe'] },
    { name: 'Databases', items: ['PostgreSQL', 'Firebase (Firestore)', 'Oracle Database', 'Microsoft SQL Server'] },
    { name: 'Payments and tools', items: ['Paymob', 'Shopify API', 'REST APIs', 'Git', 'GitHub Actions', 'Docker', 'CI/CD', 'Jira'] },
    { name: 'Concepts', items: ['OOP', 'Design patterns', 'Clean code', 'System design', 'Testing', 'Web security', 'Machine learning', 'Computer vision'] }
  ];

  const chips = list => `<div class="chips">${list.map(i => `<em>${esc(i)}</em>`).join('')}</div>`;

  $('#timeline').innerHTML = jobs.map(j => `
    <li${j.now ? ' class="now"' : ''}>
      <p class="when">${esc(j.when)}</p>
      <h3>${esc(j.role)}</h3>
      <p class="org">${esc(j.org)}</p>
      <p class="d">${esc(j.d)}</p>
    </li>`).join('');

  $('#tracks').innerHTML = tracks.map(t => `<div class="track"><h4>${esc(t.name)}</h4>${chips(t.items)}</div>`).join('');
  $('#skillrows').innerHTML = skills.map(s => `<div class="srow"><h3>${esc(s.name)}</h3>${chips(s.items)}</div>`).join('');

  /* ---------- Index timings (Tasks repo, docs/INDEXES.md) ---------- */
  const perf = [
    { q: 'Top 3 people per project', b: 54839, a: 1197 },
    { q: 'Task list, biggest project, page 3', b: 155, a: 0.3 },
    { q: 'Overdue tasks', b: 180, a: 90 },
    { q: 'Tasks with all given tags', b: 167, a: 90 }
  ];
  const ms = v => v >= 1000 ? `${(v / 1000).toFixed(1)} s` : `${v} ms`;
  const perfEl = $('#perf');
  if (perfEl) perfEl.innerHTML = perf.map(p => {
    const pct = Math.max(p.a / p.b * 100, 0.6);
    const x = p.b / p.a;
    const gain = x >= 10 ? `${Math.round(x).toLocaleString('en')}× faster` : `${x.toFixed(1)}× faster`;
    return `<div class="pr">
      <p class="pr-q"><span>${esc(p.q)}</span><b>${gain}</b></p>
      <div class="bar-b"><span>Before: ${ms(p.b)}</span></div>
      <div class="bar-a" style="--w:${pct.toFixed(2)}%"><i></i><span>After: ${ms(p.a)}</span></div>
    </div>`;
  }).join('');

  /* ---------- Waybill barcode (decorative) ---------- */
  const bc = $('#barcode');
  if (bc) {
    let x = 6, seed = 10482, bars = '';
    while (x < 212) {
      seed = (seed * 9301 + 49297) % 233280;
      const w = 1 + (seed % 3);
      bars += `<rect x="${x}" y="0" width="${w}" height="56"/>`;
      x += w + 1 + ((seed >> 4) % 3);
    }
    bc.innerHTML = bars;
  }

  /* ---------- Architecture wires ---------- */
  const arch = $('#arch');
  const svg = $('#wires');
  const edges = [['n-browser', 'n-paymob'], ['n-paymob', 'n-app'], ['n-browser', 'n-app'], ['n-app', 'n-db'], ['n-app', 'n-video']];
  let paths = [], dots = [], lens = [], raf = 0, seen = false;

  const box = id => {
    const a = arch.getBoundingClientRect(), r = document.getElementById(id).getBoundingClientRect();
    const l = r.left - a.left, t = r.top - a.top;
    return { l, t, r: l + r.width, b: t + r.height, cx: l + r.width / 2, cy: t + r.height / 2 };
  };

  const draw = () => {
    const a = arch.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${a.width} ${a.height}`);
    const ds = edges.map(([from, to]) => {
      const p = box(from), q = box(to);
      if (Math.abs(p.cy - q.cy) < 8) return `M${p.r} ${p.cy} L${q.l} ${q.cy}`;
      const sat = from === 'n-app' ? q : p;
      const x = sat.cx;
      return p.cy < q.cy ? `M${x} ${p.b} L${x} ${q.t}` : `M${x} ${p.t} L${x} ${q.b}`;
    });
    svg.innerHTML = ds.map(d => `<path d="${d}"/>`).join('') + ds.map(() => '<circle r="4"/>').join('');
    paths = [...svg.querySelectorAll('path')];
    dots = [...svg.querySelectorAll('circle')];
    lens = paths.map(p => p.getTotalLength());
    place(performance.now());
  };

  const place = t => {
    paths.forEach((p, i) => {
      const k = (t / 1900 + i * 0.29) % 1;
      const pt = p.getPointAtLength(k * lens[i]);
      dots[i].setAttribute('cx', pt.x.toFixed(1));
      dots[i].setAttribute('cy', pt.y.toFixed(1));
    });
  };

  const loop = t => { place(t); raf = requestAnimationFrame(loop); };
  const start = () => { if (!raf && seen && !calm.matches) raf = requestAnimationFrame(loop); };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };

  const archSize = new ResizeObserver(draw);
  archSize.observe(arch);
  const archSeen = new IntersectionObserver(([e]) => { seen = e.isIntersecting; seen ? start() : stop(); });
  archSeen.observe(arch);
  if (document.fonts) document.fonts.ready.then(draw);

  /* Highlight the server events in turn */
  const evs = [...document.querySelectorAll('#events li')];
  let ev = 0, evTimer = 0;
  const step = () => { evs.forEach((li, i) => li.classList.toggle('on', i === ev)); ev = (ev + 1) % evs.length; };
  const runEvents = () => {
    clearInterval(evTimer);
    evs.forEach(li => li.classList.remove('on'));
    if (!calm.matches) { step(); evTimer = setInterval(step, 1900); }
  };
  runEvents();
  calm.addEventListener('change', () => { runEvents(); calm.matches ? stop() : start(); });

  /* ---------- Media viewer ---------- */
  const dlg = $('#viewer');
  const body = $('#viewer-body');
  const open = html => { body.innerHTML = html; dlg.showModal(); };
  const close = () => dlg.close();
  dlg.addEventListener('close', () => { body.innerHTML = ''; });
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
  $('#viewer-close').addEventListener('click', close);

  $('#film-btn').addEventListener('click', () => {
    open(`<video controls autoplay playsinline preload="metadata" poster="assets/mr-chemistry-film.jpg" src="assets/mr-chemistry-film.mp4"></video>
      <p class="cap">Launch film for MR Chemistry.</p>`);
  });

  $('#uml').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const src = esc(b.dataset.src);
    open(`<img src="${src}" alt="${esc(b.dataset.alt)}"><p class="cap">${esc(b.dataset.alt)} <a href="${src}" target="_blank" rel="noopener">Open full size</a></p>`);
  });

  /* ---------- Copy email ---------- */
  const copy = $('#copy');
  copy.addEventListener('click', async () => {
    const label = copy.querySelector('span');
    try {
      await navigator.clipboard.writeText('ahmedtawfeek691@gmail.com');
      label.textContent = 'Copied';
    } catch {
      label.textContent = 'Select and copy';
    }
    setTimeout(() => { label.textContent = 'Copy'; }, 2200);
  });
}
