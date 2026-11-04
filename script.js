/* ============================================================
   Venu-exe portfolio — interactions
   matrix rain · typewriter hero · scroll reveals · nav · form
   ============================================================ */
(function () {
    'use strict';

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Matrix rain background ---------- */
    const canvas = document.getElementById('matrix-canvas');
    const ctx = canvas.getContext('2d');
    const CHARS = 'アイウエオカキクケコサシスセソ01<>$#@%&*+=/\\|{}[];: vents0123456789';
    let cols, drops, fontSize;

    function sizeMatrix() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        fontSize = Math.max(12, Math.floor(window.innerWidth / 90));
        cols = Math.floor(canvas.width / fontSize);
        drops = new Array(cols).fill(0).map(() => Math.floor(Math.random() * -50));
    }

    function drawMatrix() {
        ctx.fillStyle = 'rgba(5, 8, 7, 0.09)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.font = fontSize + 'px "Fira Code", monospace';
        const accent = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#00ff41';
        for (let i = 0; i < cols; i++) {
            const ch = CHARS[Math.floor(Math.random() * CHARS.length)];
            ctx.fillStyle = Math.random() > 0.975 ? '#ffffff' : accent;
            ctx.fillText(ch, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        }
    }

    if (canvas && !prefersReduced) {
        sizeMatrix();
        window.addEventListener('resize', sizeMatrix);
        setInterval(drawMatrix, 66);
    } else if (canvas) {
        canvas.style.display = 'none';
    }

    /* ---------- Typewriter hero ---------- */
    const heroLines = [
        { el: document.getElementById('typeWho'),     text: 'venu-exe — ethical hacker & security researcher' },
        { el: document.getElementById('typeMission'), text: '"Finding vulnerabilities before the bad guys do. Breaking things responsibly."' },
        { el: document.getElementById('typeStatus'),  text: 'bug_bounty: ACTIVE  |  disclosure: RESPONSIBLE  |  harm: NONE' }
    ];

    function typeLine(line, done) {
        if (!line.el) { done(); return; }
        if (prefersReduced) { line.el.textContent = line.text; done(); return; }
        let i = 0;
        (function tick() {
            if (i <= line.text.length) {
                line.el.textContent = line.text.slice(0, i);
                i++;
                setTimeout(tick, 22 + Math.random() * 30);
            } else {
                done();
            }
        })();
    }

    (function typeAll(idx) {
        if (idx >= heroLines.length) return;
        typeLine(heroLines[idx], () => setTimeout(() => typeAll(idx + 1), 250));
    })(0);

    /* ---------- Scroll reveal + skill bars ---------- */
    const revealEls = document.querySelectorAll('.reveal');
    const skillFills = document.querySelectorAll('.skill-fill');

    if ('IntersectionObserver' in window && !prefersReduced) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add('visible');
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.15 });
        revealEls.forEach((el) => io.observe(el));

        const barIo = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.style.width = e.target.dataset.level + '%';
                    barIo.unobserve(e.target);
                }
            });
        }, { threshold: 0.4 });
        skillFills.forEach((el) => barIo.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('visible'));
        skillFills.forEach((el) => { el.style.width = el.dataset.level + '%'; });
    }

    /* ---------- Header: scrolled state, mobile nav, active link ---------- */
    const header = document.getElementById('siteHeader');
    const navToggle = document.getElementById('navToggle');
    const siteNav = document.getElementById('siteNav');
    const navLinks = siteNav.querySelectorAll('.nav-link');
    const sections = Array.from(document.querySelectorAll('main section[id]'));

    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });

    navToggle.addEventListener('click', () => {
        const open = siteNav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(open));
    });

    navLinks.forEach((link) => link.addEventListener('click', () => {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
    }));

    if ('IntersectionObserver' in window) {
        const secIo = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
                }
            });
        }, { rootMargin: '-40% 0px -55% 0px' });
        sections.forEach((s) => secIo.observe(s));
    }

    /* ---------- Accent theme picker ---------- */
    const root = document.documentElement;
    const dots = document.querySelectorAll('.accent-dot');
    const savedAccent = localStorage.getItem('venu-accent');
    if (savedAccent && ['green', 'cyan', 'purple', 'amber'].includes(savedAccent)) {
        setAccent(savedAccent);
    }

    function setAccent(name) {
        root.setAttribute('data-accent', name);
        dots.forEach((d) => d.classList.toggle('active', d.dataset.accent === name));
        localStorage.setItem('venu-accent', name);
    }
    dots.forEach((d) => d.addEventListener('click', () => setAccent(d.dataset.accent)));

    /* ---------- Contact form: simulated secure transmission ---------- */
    const form = document.getElementById('contactForm');
    const txLog = document.getElementById('txLog');

    function log(msg, cls) {
        const p = document.createElement('p');
        p.className = cls || 'ok';
        p.textContent = msg;
        txLog.appendChild(p);
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        txLog.innerHTML = '';

        const name = document.getElementById('cf-name').value.trim();
        const email = document.getElementById('cf-email').value.trim();
        const message = document.getElementById('cf-msg').value.trim();

        if (!name || !email || !message) {
            log('[!] error: all fields required — transmission aborted', 'err');
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            log('[!] error: invalid return_address format', 'err');
            return;
        }

        // persist locally (simulated secure channel)
        try {
            const store = JSON.parse(localStorage.getItem('venu-secure-messages') || '[]');
            store.push({ name, email, message, at: new Date().toISOString() });
            localStorage.setItem('venu-secure-messages', JSON.stringify(store));
        } catch (_) { /* storage unavailable — ignore */ }

        const steps = [
            '[>] establishing secure tunnel ...',
            '[>] encrypting payload with PGP fingerprint B62E C921 ... VNU1 337X',
            '[>] routing via anonymized channel ...',
            '[✓] message received by venu-exe — expect a reply at ' + email
        ];
        steps.forEach((s, i) => setTimeout(() => log(s), prefersReduced ? 0 : 450 * (i + 1)));
        form.reset();
    });

    /* ---------- Footer year ---------- */
    document.getElementById('year').textContent = new Date().getFullYear();
})();
