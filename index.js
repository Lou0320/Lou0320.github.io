<<<<<<< HEAD
// EmailJS Configuration
// 1. Go to https://www.emailjs.com/ and create a free account
// 2. Add an Email Service (e.g. Gmail) -> copy the Service ID
// 3. Create an Email Template with variables: {{from_name}}, {{from_email}}, {{message}}
//    -> copy the Template ID
// 4. Go to Account -> API Keys -> copy your Public Key
// Then replace the three placeholders below:

=======
// Title : EmailJS configuration
// initializes EmailJS keys used to send the contact form
>>>>>>> 8401d3b3020cf85bbac19a634b63c649838c7c4d
const EMAILJS_PUBLIC_KEY  = 'ldF5tiJUwllEH8iOz';
const EMAILJS_SERVICE_ID  = 'service_lou0320';
const EMAILJS_TEMPLATE_ID = 'template_lou0320';
emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

<<<<<<< HEAD
// Header height -> CSS variable
// The header is fixed and its height changes with screen size (the nav wraps on
// mobile). Exposing it as --header-h lets the CSS offset the hero and anchor
// jumps (scroll-padding-top) so nothing hides under the header.
const header = document.querySelector('header');
function syncHeaderHeight() {
    document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
}
syncHeaderHeight();
window.addEventListener('resize', syncHeaderHeight);
if ('ResizeObserver' in window) new ResizeObserver(syncHeaderHeight).observe(header);

// Section fade-in on scroll
const sections = Array.from(document.querySelectorAll('main section'));
if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });
    sections.forEach(s => revealObs.observe(s));
} else {
    sections.forEach(s => s.classList.add('visible'));
}

// Nav active link highlight
const navLinks = Array.from(document.querySelectorAll('nav a'));
let navTicking = false;
function setActiveNav() {
    navTicking = false;
    const probe = header.offsetHeight + window.innerHeight * 0.25;
    let current = sections[0];
    sections.forEach(s => {
        if (s.getBoundingClientRect().top <= probe) current = s;
    });
    // at the very bottom of the page, highlight the last section
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1];
    }
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current.id));
}
window.addEventListener('scroll', () => {
    if (!navTicking) { navTicking = true; requestAnimationFrame(setActiveNav); }
}, { passive: true });
window.addEventListener('resize', setActiveNav);
setActiveNav();

// Logo spin + sparkles
(function () {
    const logoLink = document.getElementById('logo-link');
    const logoImg  = document.getElementById('logo-img');
    const colors   = ['#a3c9f9', '#b9a4f2', '#ffd6f0', '#c2f0ff', '#ffe6a0'];
    const shapes   = ['✦', '✧', '★', '✩', '•', '⋆'];

    function spawnSparkles() {
        const rect = logoImg.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        for (let i = 0; i < 14; i++) {
            const el = document.createElement('span');
            el.className = 'sparkle';
            const angle = Math.random() * 2 * Math.PI;
            const dist  = 30 + Math.random() * 55;
            const size  = 8 + Math.random() * 12;
            el.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
            el.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
            el.style.left = cx + 'px';
            el.style.top = cy + 'px';
            el.style.color = colors[Math.floor(Math.random() * colors.length)];
            el.style.fontSize = size + 'px';
            el.textContent = shapes[Math.floor(Math.random() * shapes.length)];
            el.style.animationDelay = (Math.random() * 0.2) + 's';
            document.body.appendChild(el);
            el.addEventListener('animationend', () => el.remove());
        }
    }
    function triggerAnimation() {
        logoImg.classList.remove('spinning');
        void logoImg.offsetWidth; // restart the animation
        logoImg.classList.add('spinning');
        spawnSparkles();
    }
    logoLink.addEventListener('mouseenter', triggerAnimation);
    logoLink.addEventListener('click', triggerAnimation);
    logoImg.addEventListener('animationend', () => logoImg.classList.remove('spinning'));
})();

// Discourage saving pictures
// Blocks right-click "Save image as…" and dragging images out of the page.
// (Nothing shown in a browser can be fully protected, but this stops casual saving.)
document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('img, .p-cover, #img-zoom-modal')) e.preventDefault();
});
document.addEventListener('dragstart', (e) => {
    if (e.target.tagName === 'IMG') e.preventDefault();
});
document.querySelectorAll('img').forEach(img => img.setAttribute('draggable', 'false'));

// Contact Form (EmailJS)
=======
// Title : Smooth Scroll
// delegated nav handling is implemented in the header inline script (uses flags/offsets)

// Title : Reveal Sections
// fade in sections as the user scrolls
function revealSections() {
    const threshold = (window.innerHeight || document.documentElement.clientHeight) / 2 + 20;
    document.querySelectorAll('section').forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top < threshold) section.classList.add('visible');
    });
}
window.addEventListener('scroll', revealSections, { passive: true });
window.addEventListener('DOMContentLoaded', revealSections);

// Title : Nav Active
// update the active nav link based on title proximity
function setActiveNav() {
    const REF_PERCENT = 0.25;
    const viewportH = window.innerHeight || document.documentElement.clientHeight;
    const refY = Math.round(viewportH * REF_PERCENT);
    const candidates = Array.from(document.querySelectorAll('section')).map(section => {
        const title = section.querySelector('.section-title') || section.querySelector('h1, h2, h3');
        if (!title) return null;
        const top = title.getBoundingClientRect().top;
        return { id: section.id, dist: Math.abs(top - refY) };
    }).filter(Boolean);
    if (!candidates.length) return;
    const best = candidates.reduce((a,b) => a.dist < b.dist ? a : b);
    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
    const winner = document.querySelector(`nav a[href="#${best.id}"]`);
    if (winner) winner.classList.add('active');
}
window.addEventListener('scroll', () => requestAnimationFrame(setActiveNav), { passive: true });
window.addEventListener('DOMContentLoaded', setActiveNav);

// Title : Contact Form
// send the contact form via EmailJS and provide UI feedback
>>>>>>> 8401d3b3020cf85bbac19a634b63c649838c7c4d
document.getElementById('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = document.getElementById('send-btn');
    btn.textContent = 'Sending…'; btn.disabled = true;
    const now = new Date();
    const timeStr = now.toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
                  + ' at ' + now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    const templateParams = {
        from_name:  this.querySelector('[name="from_name"]').value,
        from_email: this.querySelector('[name="from_email"]').value,
        message:    this.querySelector('[name="message"]').value,
        time:       timeStr
    };
    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
<<<<<<< HEAD
        .then(() => {
            btn.textContent = 'Message Sent ✓';
            btn.style.background = '#6bcb8b';
            this.reset();
        })
        .catch((err) => {
            console.error('EmailJS error:', err);
            btn.textContent = 'Failed, try again';
            btn.style.background = '#f97b7b';
            btn.disabled = false;
        });
});

// Lightbox (artwork viewer)
const lightbox = (function () {
    const modal = document.getElementById('img-zoom-modal');
    const img   = modal.querySelector('img');
    const count = modal.querySelector('.lb-count');
    let items = [];   // [{ src, alt, pixel }]
    let idx = 0;

    function render() {
        const it = items[idx];
        img.src = it.src;
        img.alt = it.alt;
        img.classList.toggle('pixel', it.pixel);
        count.textContent = items.length > 1 ? `${idx + 1} / ${items.length}` : '';
        modal.querySelector('.lb-prev').hidden = items.length < 2;
        modal.querySelector('.lb-next').hidden = items.length < 2;
    }
    function open(list, start) {
        items = list; idx = start;
        render();
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        modal.querySelector('.close-btn').focus();
    }
    function close() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        img.src = '';
    }
    function step(d) { idx = (idx + d + items.length) % items.length; render(); }

    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.closest('.close-btn')) close();
        else if (e.target.closest('.lb-prev')) step(-1);
        else if (e.target.closest('.lb-next')) step(1);
    });
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('open')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
    });

    return { open, isOpen: () => modal.classList.contains('open') };
})();

// Passions card deck
(function () {
    const deck = document.getElementById('passion-deck');
    if (!deck) return;
    const cards  = Array.from(deck.querySelectorAll('.p-card'));
    const n      = cards.length;
    const dotsEl = document.querySelector('.deck-dots');
    const index  = document.querySelector('.passion-index');
    const section = document.getElementById('passions');
    let active = 0;
    let dragX = 0;

    // Build the side index + dots from the cards
    const tabs = cards.map((card, i) => {
        const li = document.createElement('li');
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('role', 'tab');
        b.innerHTML = `<span class="num">${String(i + 1).padStart(2, '0')}</span><span></span>`;
        b.lastChild.textContent = card.dataset.title;
        b.addEventListener('click', () => go(i));
        li.appendChild(b);
        index.appendChild(li);
        return b;
    });
    const dots = cards.map(() => dotsEl.appendChild(document.createElement('span')));

    function layout() {
        cards.forEach((card, i) => {
            const d = i - active;
            let t, o, z;
            if (d < 0) {                         // already seen: tossed to the left
                t = 'translateX(-125%) rotate(-14deg)';
                o = 0; z = 1;
            } else if (d === 0) {                // top card (follows the drag)
                t = `translateX(${dragX}px) rotate(${dragX / 18}deg)`;
                o = 1; z = 100;
            } else {                             // waiting in the pile
                const k = Math.min(d, 3);
                t = `translate(${k * 16}px, ${k * -12}px) scale(${1 - k * 0.05}) rotate(${k * 2.5}deg)`;
                o = d > 3 ? 0 : 1 - k * 0.12;
                z = 100 - d;
            }
            card.style.transform = t;
            card.style.opacity = o;
            card.style.zIndex = z;
            card.classList.toggle('is-active', d === 0);
            card.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
            card.inert = d !== 0;
        });
        tabs.forEach((b, i) => b.setAttribute('aria-selected', i === active ? 'true' : 'false'));
        dots.forEach((s, i) => s.classList.toggle('on', i === active));
    }

    function go(i) {
        active = (i + n) % n;
        dragX = 0;
        layout();
        // keep the selected chip visible on mobile (horizontal list)
        tabs[active].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }

    document.getElementById('deck-prev').addEventListener('click', () => go(active - 1));
    document.getElementById('deck-next').addEventListener('click', () => go(active + 1));

    // Drag / swipe the top card
    let startX = null, startY = 0, pointerId = null, card = null, horizontal = null;
    deck.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 || e.target.closest('button, a')) return;
        card = e.target.closest('.p-card.is-active');
        if (!card) return;
        startX = e.clientX; startY = e.clientY; pointerId = e.pointerId; horizontal = null;
    });
    deck.addEventListener('pointermove', (e) => {
        if (startX === null || e.pointerId !== pointerId) return;
        const dx = e.clientX - startX, dy = e.clientY - startY;
        if (horizontal === null && Math.abs(dx) + Math.abs(dy) > 6) {
            horizontal = Math.abs(dx) > Math.abs(dy);
            if (!horizontal) { startX = null; return; }   // let the page scroll
            card.setPointerCapture(pointerId);
            card.classList.add('dragging');
        }
        if (horizontal) { dragX = dx; layout(); }
    });
    function endDrag() {
        if (startX === null) return;
        if (card) card.classList.remove('dragging');
        const dx = dragX;
        startX = null; card = null;
        if (dx < -80) go(active + 1);
        else if (dx > 80) go(active - 1);
        else { dragX = 0; layout(); }
    }
    deck.addEventListener('pointerup', endDrag);
    deck.addEventListener('pointercancel', endDrag);

    // Keyboard: left/right arrow keys while the passions section is on screen
    document.addEventListener('keydown', (e) => {
        if (lightbox.isOpen() || e.target.closest('input, textarea')) return;
        const r = section.getBoundingClientRect();
        if (r.top > window.innerHeight * 0.6 || r.bottom < window.innerHeight * 0.4) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1); }
        if (e.key === 'ArrowLeft')  { e.preventDefault(); go(active - 1); }
    });

    // Thumbnails open the lightbox with that card's whole gallery
    cards.forEach(c => {
        const btns = Array.from(c.querySelectorAll('.p-thumbs button'));
        const list = btns.map(b => {
            const im = b.querySelector('img');
            return { src: b.dataset.full, alt: im.alt, pixel: b.hasAttribute('data-pixel') };
        });
        btns.forEach((b, i) => b.addEventListener('click', () => lightbox.open(list, i)));
    });

    layout();
})();
=======
        .then(() => { btn.textContent = 'Message Sent ✓'; btn.style.background = '#6bcb8b'; this.reset(); })
        .catch((err) => { console.error('EmailJS error:', err); btn.textContent = 'Failed – Try Again'; btn.style.background = '#f97b7b'; btn.disabled = false; });
});

// Title : Image Modal
// open/close image zoom modal used by galleries
document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('img-zoom-modal');
    if (!modal) return;
    const modalImg = modal.querySelector('img');
    function closeModal() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; modalImg.src = ''; }
    modal.addEventListener('click', function (e) { if (e.target === modal || e.target.classList.contains('close-btn')) closeModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });
});

// Title : Scroll-reactive Star Stickers
(function(){
    const STAR_COUNT = 3;
    const stars = [];
    let ranges = [];

    function createStars() {
        const container = document.createElement('div');
        container.id = 'scroll-stars';
        document.body.appendChild(container);
        // Divide the viewport vertically into non-overlapping bands so stars don't touch
        const bands = [ {min:12, max:32}, {min:42, max:62}, {min:72, max:88} ];
        for (let i = 0; i < STAR_COUNT; i++) {
            const el = document.createElement('div');
            el.className = 'floating-star';
            // moderate sizes to avoid overlap
            const size = 90 + Math.round(Math.random() * 90); // 90..180
            el.style.width = size + 'px';
            el.style.height = size + 'px';
            // alternate sides for clear separation
            const sideLeft = (i % 2 === 0);
            if (sideLeft) el.style.left = Math.round(3 + Math.random() * 5) + '%';
            else el.style.right = Math.round(3 + Math.random() * 5) + '%';
            // pick a vertical position inside the assigned band
            const band = bands[i % bands.length];
            el.style.top = Math.round(band.min + Math.random() * (band.max - band.min)) + '%';
            // rotation + initial scale
            el.style.transform = `translateY(0px) rotate(${Math.floor(Math.random()*30-15)}deg) scale(${0.95 + Math.random()*0.3})`;
            container.appendChild(el);
            stars.push(el);
            // assign non-overlapping show ranges spaced through the document
            const start = Math.max(0, (i + 0.5) / STAR_COUNT - 0.12);
            const end = Math.min(1, start + 0.18);
            ranges.push({ start, end });
        }
    }

    let ticking = false;
    function onScroll() {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateStars);
        }
    }

    function updateStars() {
        ticking = false;
        const scrollY = window.scrollY || window.pageYOffset;
        const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        const progress = scrollY / max;
        stars.forEach((el, i) => {
            const r = ranges[i];
            const mid = (r.start + r.end) / 2;
            const width = r.end - r.start;
            if (progress >= r.start && progress <= r.end) {
                // visible: opacity increases toward middle of range
                const t = 1 - Math.abs((progress - mid) / (width/2));
                el.style.opacity = String(Math.max(0, Math.min(1, t)));
                // vertical parallax around center
                const offset = (progress - mid) * window.innerHeight * (0.4 + i*0.03);
                const rot = (i % 2 === 0) ? (progress - mid) * 40 : -(progress - mid) * 40;
                const scale = 0.9 + 0.4 * t;
                el.style.transform = `translateY(${offset}px) rotate(${rot}deg) scale(${scale})`;
            } else {
                el.style.opacity = '0';
            }
        });
    }

    function init() {
        createStars();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', () => { /* recompute not needed here */ });
        // initial update
        updateStars();
    }

    if (document.readyState === 'complete' || document.readyState === 'interactive') init();
    else document.addEventListener('DOMContentLoaded', init);
})();

// Title : Passion Gallery Sliders
// convert passion galleries into simple, accessible sliders
document.addEventListener('DOMContentLoaded', function () {
    function createSlider(gallery) {
        const images = Array.from(gallery.querySelectorAll('img'));
        if (images.length === 0) return;
        const slider = document.createElement('div'); slider.className = 'gallery-slider';
        const slides = document.createElement('div'); slides.className = 'slides';
        images.forEach(orig => { const s = document.createElement('img'); s.className = 'slide-img'; s.src = orig.getAttribute('src'); s.alt = orig.getAttribute('alt') || ''; slides.appendChild(s); });
        slider.appendChild(slides);
        const prevBtn = document.createElement('button'); prevBtn.className = 'slider-arrow prev'; prevBtn.type = 'button'; prevBtn.innerHTML = '‹';
        const nextBtn = document.createElement('button'); nextBtn.className = 'slider-arrow next'; nextBtn.type = 'button'; nextBtn.innerHTML = '›';
        slider.appendChild(prevBtn); slider.appendChild(nextBtn);
        gallery.innerHTML = ''; gallery.appendChild(slider);
        let idx = 0;
        function show(i, animate = true) {
            idx = ((i % images.length) + images.length) % images.length;
            const applyTransform = () => { slides.style.transform = `translateX(-${idx * 100}%)`; };
            if (!animate) { const prevTransition = slides.style.transition; slides.style.transition = 'none'; applyTransform(); requestAnimationFrame(() => { slides.style.transition = prevTransition || ''; }); return; }
            requestAnimationFrame(() => { applyTransform(); });
        }
        prevBtn.addEventListener('click', () => show(idx - 1)); nextBtn.addEventListener('click', () => show(idx + 1));
        slider.tabIndex = 0; slider.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') prevBtn.click(); if (e.key === 'ArrowRight') nextBtn.click(); });
        let startX = null; slider.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; });
        slider.addEventListener('touchend', (e) => { if (startX === null) return; const dx = e.changedTouches[0].clientX - startX; if (Math.abs(dx) > 40) { if (dx < 0) nextBtn.click(); else prevBtn.click(); } startX = null; });
        slides.addEventListener('click', (e) => { if (e.target && e.target.tagName === 'IMG') { const modal = document.getElementById('img-zoom-modal'); const modalImg = modal.querySelector('img'); modalImg.src = e.target.src; modalImg.alt = e.target.alt || ''; modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; } });
        show(0, false);
    }
    document.querySelectorAll('.passion-gallery').forEach(g => createSlider(g));
});

// Title : CV Download Modal
document.addEventListener('DOMContentLoaded', function () {
    const trigger = document.querySelector('.cv-download');
    const modal = document.getElementById('cv-modal');
    if (!trigger || !modal) return;
    const closeBtn = modal.querySelector('.cv-close');

    function openModal() {
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        trigger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }
    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        trigger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    trigger.addEventListener('click', function () { openModal(); });
    closeBtn && closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    modal.querySelectorAll('.cv-option').forEach(btn => {
        btn.addEventListener('click', function () {
            const file = this.dataset.file;
            if (!file) return;
            const a = document.createElement('a');
            a.href = file;
            a.download = file.split('/').pop();
            document.body.appendChild(a);
            a.click();
            a.remove();
            closeModal();
        });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });
});

// Title : Global scroll helper
window.scrollToSectionById = function(id) {
    try {
        const target = document.getElementById(id);
        if (!target) return;
        const header = document.querySelector('header');
        const headerHeight = header ? header.offsetHeight : 0;
        const extraGap = 12;
        const viewportH = window.innerHeight || document.documentElement.clientHeight;
        const flag = target.querySelector('.section-flag');
        if (flag) {
            const flagPosPercent = parseFloat(target.dataset.flagPos) || parseFloat(target.dataset.scrollPos) || 0.18;
            const desiredViewportY = Math.round(viewportH * flagPosPercent);
            const flagTop = flag.getBoundingClientRect().top + window.scrollY;
            const top = Math.max(0, flagTop - headerHeight - desiredViewportY - extraGap);
            window.scrollTo({ top, behavior: 'smooth' });
        } else {
            const rectTop = target.getBoundingClientRect().top + window.scrollY;
            const desiredPercent = parseFloat(target.dataset.scrollPos) || 0.08;
            const desiredViewportY = Math.round(viewportH * desiredPercent);
            const top = Math.max(0, rectTop - headerHeight - desiredViewportY - extraGap);
            window.scrollTo({ top, behavior: 'smooth' });
        }
        document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
        const winner = document.querySelector(`nav a[href="#${id}"]`);
        if (winner) winner.classList.add('active');
        window._lastManualActivation = { id, time: Date.now() };
        try { history.pushState(null, '', '#' + id); } catch (e) { /* ignore */ }
    } catch (e) { console.error('scrollToSectionById error', e); }
};

// Fallback: delegated click to open CV modal in case DOMContentLoaded binding missed timing
document.addEventListener('click', function (e) {
    const trigger = e.target.closest && e.target.closest('.cv-download');
    if (!trigger) return;
    const modal = document.getElementById('cv-modal');
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    trigger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
});
>>>>>>> 8401d3b3020cf85bbac19a634b63c649838c7c4d
