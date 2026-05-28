// Title : EmailJS configuration
// initializes EmailJS keys used to send the contact form
const EMAILJS_PUBLIC_KEY  = 'ldF5tiJUwllEH8iOz';
const EMAILJS_SERVICE_ID  = 'service_lou0320';
const EMAILJS_TEMPLATE_ID = 'template_lou0320';
emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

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
