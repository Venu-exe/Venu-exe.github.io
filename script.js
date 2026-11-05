/* ============================================================
   venus3c portfolio — interactions
   matrix rain · orb parallax · reveals · counters · nav
   accent themes · interactive terminal
   ============================================================ */
(function () {
    'use strict';

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Matrix rain (subtle) ---------- */
    const canvas = document.getElementById('matrix-canvas');
    if (canvas && !prefersReduced) {
        const ctx = canvas.getContext('2d');
        const CHARS = 'アイウエオカキクケコサシスセソタチツテト01<>/#$@%&*+=~VENUS3C0123456789';
        let cols, drops, fontSize;
        function size() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            fontSize = Math.max(13, Math.floor(window.innerWidth / 110));
            cols = Math.floor(canvas.width / fontSize);
            drops = new Array(cols).fill(0).map(() => Math.floor(Math.random() * -60));
        }
        function draw() {
            ctx.fillStyle = 'rgba(7, 11, 20, 0.10)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.font = fontSize + 'px "JetBrains Mono", monospace';
            const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#00d4ff';
            for (let i = 0; i < cols; i++) {
                ctx.fillStyle = Math.random() > 0.985 ? '#ffffff' : accent;
                ctx.fillText(CHARS[Math.floor(Math.random() * CHARS.length)], i * fontSize, drops[i] * fontSize);
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.978) drops[i] = 0;
                drops[i]++;
            }
        }
        size();
        window.addEventListener('resize', size);
        setInterval(draw, 80);
    } else if (canvas) {
        canvas.style.display = 'none';
    }

    /* ---------- Orb parallax ---------- */
    if (!prefersReduced) {
        const orbs = document.querySelectorAll('.orb');
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 24;
            const y = (e.clientY / window.innerHeight - 0.5) * 24;
            orbs.forEach((orb, i) => {
                const f = (i + 1) * 0.6;
                const base = orb.classList.contains('orb3') ? 'translate(-50%,-50%) ' : '';
                orb.style.transform = base + `translate(${x * f}px, ${y * f}px)`;
            });
        }, { passive: true });
    }

    /* ---------- Reveal on scroll ---------- */
    const fadeEls = document.querySelectorAll('.fade-in');
    if ('IntersectionObserver' in window && !prefersReduced) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e, i) => {
                if (e.isIntersecting) {
                    setTimeout(() => e.target.classList.add('visible'), (i % 4) * 70);
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.1 });
        fadeEls.forEach((el) => io.observe(el));
    } else {
        fadeEls.forEach((el) => el.classList.add('visible'));
    }

    /* ---------- Animated stat counters ---------- */
    const statNums = document.querySelectorAll('.stat-num');
    function countUp(el) {
        const target = parseInt(el.dataset.target, 10);
        if (prefersReduced) { el.textContent = target; return; }
        let cur = 0;
        const inc = Math.max(1, target / 50);
        const t = setInterval(() => {
            cur += inc;
            if (cur >= target) { el.textContent = target; clearInterval(t); }
            else el.textContent = Math.floor(cur);
        }, 24);
    }
    if ('IntersectionObserver' in window) {
        const cio = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) { statNums.forEach(countUp); cio.disconnect(); }
            });
        }, { threshold: 0.3 });
        const stats = document.querySelector('.stats-section');
        if (stats) cio.observe(stats);
    } else {
        statNums.forEach((el) => { el.textContent = el.dataset.target; });
    }

    /* ---------- Nav: scrolled, mobile, active ---------- */
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const links = navLinks ? navLinks.querySelectorAll('a:not(.nav-cta)') : [];
    const sections = Array.from(document.querySelectorAll('main section[id]'));

    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            const open = navLinks.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(open));
        });
        navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
            navLinks.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        }));
    }

    if ('IntersectionObserver' in window) {
        const sio = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
                }
            });
        }, { rootMargin: '-40% 0px -55% 0px' });
        sections.forEach((s) => sio.observe(s));
    }

    /* ---------- Accent themes ---------- */
    const root = document.documentElement;
    const dots = document.querySelectorAll('.accent-dot');
    const saved = localStorage.getItem('venus3c-accent');
    if (saved && ['cyan', 'green', 'violet', 'amber'].includes(saved)) setAccent(saved);
    function setAccent(name) {
        root.setAttribute('data-accent', name);
        dots.forEach((d) => d.classList.toggle('active', d.dataset.accent === name));
        try { localStorage.setItem('venus3c-accent', name); } catch (_) {}
    }
    dots.forEach((d) => d.addEventListener('click', () => setAccent(d.dataset.accent)));

    /* ============================================================
       Interactive terminal
       ============================================================ */
    const termOutput = document.getElementById('termOutput');
    const termInput = document.getElementById('termInput');
    const termBody = document.getElementById('termBody');

    function scrollTerm() { termOutput.scrollTop = termOutput.scrollHeight; }
    function line(html, cls) {
        const d = document.createElement('div');
        d.className = 'line ' + (cls || 'output');
        d.innerHTML = html;
        termOutput.appendChild(d);
        scrollTerm();
        return d;
    }
    function printLines(arr, cls, delay) {
        arr.forEach((t, i) => setTimeout(() => line(t, cls), prefersReduced ? 0 : i * (delay || 60)));
    }
    function echo(cmd) {
        line('<span class="prompt">venus3c@kali:~$</span> <span class="cmd"></span>', '');
        termOutput.lastChild.querySelector('.cmd').textContent = cmd;
    }

    const PROFILE_JSON = [
        '{',
        '  <span class="highlight">"handle"</span>: <span class="str">"venus3c"</span>,',
        '  <span class="highlight">"name"</span>: <span class="str">"Venu Gopal"</span>,',
        '  <span class="highlight">"alias"</span>: <span class="str">"z3r00s3c"</span>,',
        '  <span class="highlight">"location"</span>: <span class="str">"Tiruvannamalai, India"</span>,',
        '  <span class="highlight">"role"</span>: <span class="str">"Security Researcher"</span>,',
        '  <span class="highlight">"focus"</span>: [<span class="str">"IDOR"</span>, <span class="str">"Auth Bypass"</span>, <span class="str">"BAC"</span>, <span class="str">"GraphQL"</span>, <span class="str">"API Security"</span>],',
        '  <span class="highlight">"platforms"</span>: [<span class="str">"HackerOne"</span>, <span class="str">"Bugcrowd"</span>, <span class="str">"Intigriti"</span>],',
        '  <span class="highlight">"tools_built"</span>: <span class="success">31</span>,',
        '  <span class="highlight">"status"</span>: <span class="success">"hunting"</span>',
        '}'
    ];

    const HELP = [
        'available commands:',
        '  <span class="highlight">whoami</span>      — who is venus3c',
        '  <span class="highlight">profile</span>     — cat profile.json',
        '  <span class="highlight">skills</span>      — jump to arsenal',
        '  <span class="highlight">projects</span>    — jump to projects',
        '  <span class="highlight">platforms</span>   — jump to platforms',
        '  <span class="highlight">journey</span>     — jump to journey',
        '  <span class="highlight">contact</span>     — jump to contact',
        '  <span class="highlight">email</span>       — show email',
        '  <span class="highlight">coffee</span>      — support the research ☕',
        '  <span class="highlight">hack</span>        — run a simulated scan',
        '  <span class="highlight">sudo</span>        — try it ;)',
        '  <span class="highlight">clear</span>       — clear terminal',
        '  <span class="highlight">exit</span>        — try to leave'
    ];

    const COMMANDS = {
        help: () => printLines(HELP, 'output', 40),
        whoami: () => line('venus3c — Venu Gopal · security researcher &amp; bug bounty hunter', 'success'),
        about: () => printLines([
            'Security researcher from Tiruvannamalai, India.',
            'I find vulnerabilities in web apps, APIs and cloud infra.',
            'Specialized in IDOR, auth bypass and broken access control.',
            'Creator of 31 open-source security tools.'
        ], 'output', 70),
        profile: () => printLines(PROFILE_JSON, 'output', 45),
        'cat profile.json': () => printLines(PROFILE_JSON, 'output', 45),
        skills: () => { printLines(['loading arsenal...'], 'dim'); setTimeout(() => document.getElementById('arsenal').scrollIntoView({ behavior: 'smooth' }), 500); },
        arsenal: () => COMMANDS.skills(),
        projects: () => { printLines(['15 pinned repos · 31 total — opening projects...'], 'dim'); setTimeout(() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' }), 500); },
        platforms: () => { printLines(['hackerone.com/venuexee · bugcrowd.com/h/venu-sh · app.intigriti.com/researcher/profile/z3r00s3c · github.com/Venu-exe'], 'output'); setTimeout(() => document.getElementById('platforms').scrollIntoView({ behavior: 'smooth' }), 500); },
        socials: () => COMMANDS.platforms(),
        journey: () => { printLines(['scrolling through the timeline...'], 'dim'); setTimeout(() => document.getElementById('journey').scrollIntoView({ behavior: 'smooth' }), 500); },
        contact: () => { printLines(['opening secure channel...'], 'dim'); setTimeout(() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }), 500); },
        email: () => line('rvenugopal152007@gmail.com — or mailto: <span class="highlight">rvenugopal152007@gmail.com</span>', 'output'),
        coffee: () => { line('☕ opening buymeacoffee.com/rvenugopalw ...', 'success'); window.open('https://www.buymeacoffee.com/rvenugopalw', '_blank', 'noopener'); },
        ls: () => line('projects/  arsenal/  platforms/  journey/  contact/  secrets/ <span class="err">(access denied)</span>', 'output'),
        sudo: () => printLines([
            'venus3c is not in the sudoers file.',
            '<span class="err">This incident will be reported.</span> <span class="dim">(to nobody 😄)</span>'
        ], 'output', 200),
        hack: () => runFakeScan(),
        scan: () => runFakeScan(),
        exploit: () => runFakeScan(),
        clear: () => { termOutput.innerHTML = ''; },
        exit: () => line('there is no exit. only scroll.', 'err'),
        quit: () => COMMANDS.exit()
    };

    function runFakeScan() {
        const steps = ['initializing scanner...', 'enumerating attack surface...', 'probing endpoints...', 'checking access control...', 'analyzing responses...'];
        steps.forEach((s, i) => setTimeout(() => line(s, 'dim'), i * 350));
        const bar = setTimeout(() => {
            const l = line('[<span class="bar">░░░░░░░░░░</span>] 0%', 'success');
            const barSpan = l.querySelector('.bar');
            let p = 0;
            const iv = setInterval(() => {
                p += 10;
                const filled = Math.floor(p / 10);
                barSpan.textContent = '█'.repeat(filled) + '░'.repeat(10 - filled);
                l.childNodes[l.childNodes.length - 1].textContent = ' ' + p + '%';
                if (p >= 100) {
                    clearInterval(iv);
                    line('[✓] scan complete — 0 issues found in this browser 😉', 'success');
                    line('<span class="dim">remember: only test systems you own or are authorized to test.</span>', 'output');
                }
            }, prefersReduced ? 0 : 180);
        }, steps.length * 350);
    }

    function handleCommand(raw) {
        const cmd = raw.trim();
        if (!cmd) return;
        echo(cmd);
        const key = cmd.toLowerCase();
        if (COMMANDS[key]) COMMANDS[key]();
        else line(`bash: ${escapeHtml(cmd)}: command not found — type <span class="highlight">help</span>`, 'err');
    }
    function escapeHtml(s) {
        return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    if (termInput && termOutput) {
        termInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                handleCommand(termInput.value);
                termInput.value = '';
            }
        });
        if (termBody) termBody.addEventListener('click', () => termInput.focus());

        /* boot sequence */
        const boot = [
            ['[boot] initializing secure shell ...', 'dim'],
            ['[boot] loading profile.json ...', 'dim'],
            ['[ok] connection established — type <span class="highlight">help</span> for commands', 'success']
        ];
        let delay = prefersReduced ? 0 : 250;
        boot.forEach(([t, c]) => { setTimeout(() => line(t, c), delay); delay += prefersReduced ? 0 : 320; });
        setTimeout(() => { PROFILE_JSON.forEach((l) => line(l, 'output')); }, delay);
        setTimeout(() => termInput.focus(), delay + (prefersReduced ? 0 : 300));
    }

    /* ---------- Footer year ---------- */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
