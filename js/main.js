// ===== DOM ELEMENTS =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const successModal = document.getElementById('successModal');

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== MOBILE MENU =====
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== FORM SUBMISSION =====
if (contactForm) contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Here you would normally send data to server
    // For now, just show success modal
    console.log('Form ', data);
    
    // Show success modal
    successModal.classList.add('active');
    
    // Reset form
    contactForm.reset();
    
    // In production, uncomment this to send 
    /*
    try {
        const response = await fetch('send-mail.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        if (response.ok) {
            successModal.classList.add('active');
            contactForm.reset();
        } else {
            alert('Произошла ошибка при отправке. Попробуйте позже.');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Произошла ошибка при отправке. Попробуйте позже.');
    }
    */
});

// Close modal function
function closeModal() {
    successModal.classList.remove('active');
}

// Close modal on outside click
if (successModal) successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
        closeModal();
    }
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.service-card, .advantage-item, .contact-item').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = sectionId;
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== ОПТИМИЗИРОВАННЫЙ ПАРАЛЛАКС =====
(function () {
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    if (!hero) return;

    // На мобильных и при настройке "уменьшить движение" — не тратим ресурсы
    const isMobile = window.matchMedia('(max-width: 968px)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isMobile || reduceMotion) return;

    let ticking = false;

    function updateParallax() {
        const scrolled = window.scrollY;
        const vh = window.innerHeight;

        if (scrolled <= vh) {
            // Фон hero отстаёт от прокрутки, контент отстаёт сильнее и тает
            hero.style.transform = 'translate3d(0,' + (scrolled * 0.35) + 'px, 0)';
            if (heroContent) {
                heroContent.style.transform = 'translate3d(0,' + (scrolled * 0.15) + 'px, 0)';
                heroContent.style.opacity = Math.max(1 - scrolled / (vh * 0.9), 0);
            }
        }
        ticking = false;
    }

    window.addEventListener('scroll', function () {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateParallax); // ровно 1 обновление за кадр
        }
    }, { passive: true });
})();


// ===== CONSOLE MESSAGE =====
console.log('%c ANTARES ', 'background: #c0c0c0; color: #1a1a1a; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c Конструкторское бюро ', 'color: #c0c0c0; font-size: 12px;');

// Колёсико исчезает после начала прокрутки
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    window.addEventListener('scroll', () => {
        scrollIndicator.style.opacity = window.scrollY > 80 ? '0' : '1';
    }, { passive: true });
}

// ===== ПРОСМОТР ПРОЕКТОВ (LIGHTBOX, ГАЛЕРЕЯ + ВИДЕО) =====
(function () {
    'use strict';
    var cards = [].slice.call(document.querySelectorAll('.portfolio-card'));
    var projects = [];
    cards.forEach(function (card) {
        var imgs = [].slice.call(card.querySelectorAll('.portfolio-img img'));
        var vids = [].slice.call(card.querySelectorAll('[data-video]'));
        if (!imgs.length && !vids.length) return;
        var num = card.querySelector('.portfolio-num');
        var title = card.querySelector('h4');
        var desc = card.querySelector('.portfolio-body p') || card.querySelector('p');
        var images = imgs.map(function (img) {
            return {
                type: 'image',
                src: img.getAttribute('src'),
                alt: img.getAttribute('alt') || '',
                kind: img.getAttribute('data-kind') || (img.classList.contains('img-photo') ? 'Фото готового изделия' : '3D-модель')
            };
        });
        vids.forEach(function (a) {
            images.push({
                type: 'video',
                src: a.getAttribute('data-video'),
                alt: a.textContent.trim(),
                kind: a.getAttribute('data-kind') || 'Видео'
            });
        });
        projects.push({
            el: card,
            num: num ? num.textContent.trim() : '',
            title: title ? title.textContent.trim() : '',
            desc: desc ? desc.textContent.trim() : '',
            tags: [].slice.call(card.querySelectorAll('.portfolio-tags span')).map(function (t) { return t.textContent.trim(); }),
            images: images
        });
    });
    if (!projects.length) return;

    var slides = [];
    projects.forEach(function (p, pi) {
        p.images.forEach(function (im, ii) {
            slides.push({ p: pi, i: ii, type: im.type, src: im.src, alt: im.alt, kind: im.kind });
        });
    });

    function flatIndexOf(pi, ii) {
        for (var k = 0; k < slides.length; k++) {
            if (slides[k].p === pi && slides[k].i === ii) return k;
        }
        return 0;
    }
    function pad(n) { return (n < 10 ? '0' : '') + n; }

    var overlay = document.createElement('div');
    overlay.className = 'lb';
    overlay.hidden = true;
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Просмотр проекта');
    overlay.innerHTML =
        '<div class="lb__scrim"></div>' +
        '<figure class="lb__sheet">' +
        '<div class="lb__stage"><span class="lb__kind"></span><img class="lb__img" alt="">' +
        '<div class="lb__video" hidden><iframe class="lb__iframe" title="Видео проекта" frameborder="0" allow="autoplay; encrypted-media; fullscreen; picture-in-picture; screen-wake-lock;" allowfullscreen></iframe></div>' +
        '</div>' +
        '<div class="lb__thumbs"></div>' +
        '<figcaption class="lb__caption">' +
        '<div class="lb__meta"><span class="lb__num"></span><span class="lb__count"></span></div>' +
        '<h3 class="lb__title"></h3>' +
        '<p class="lb__desc"></p>' +
        '<div class="lb__tags"></div>' +
        '</figcaption>' +
        '</figure>' +
        '<button class="lb__btn lb__close" type="button" aria-label="Закрыть (Esc)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
        '<button class="lb__btn lb__prev" type="button" aria-label="Предыдущий снимок"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 5l-7 7 7 7"/></svg></button>' +
        '<button class="lb__btn lb__next" type="button" aria-label="Следующий снимок"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5l7 7-7 7"/></svg></button>';
    document.body.appendChild(overlay);

    var imgEl = overlay.querySelector('.lb__img'),
        videoWrap = overlay.querySelector('.lb__video'),
        iframe = overlay.querySelector('.lb__iframe'),
        kindEl = overlay.querySelector('.lb__kind'),
        thumbsEl = overlay.querySelector('.lb__thumbs'),
        numEl = overlay.querySelector('.lb__num'),
        countEl = overlay.querySelector('.lb__count'),
        titleEl = overlay.querySelector('.lb__title'),
        descEl = overlay.querySelector('.lb__desc'),
        tagsEl = overlay.querySelector('.lb__tags'),
        stage = overlay.querySelector('.lb__stage'),
        scrim = overlay.querySelector('.lb__scrim'),
        closeBtn = overlay.querySelector('.lb__close'),
        prevBtn = overlay.querySelector('.lb__prev'),
        nextBtn = overlay.querySelector('.lb__next');

    var index = 0, lastFocus = null, hideTimer = null;

    imgEl.addEventListener('load', function () { imgEl.classList.add('is-ready'); });
    imgEl.addEventListener('error', function () { imgEl.classList.add('is-ready'); });

    function render() {
        var s = slides[index];
        var p = projects[s.p];
        var isVideo = s.type === 'video';
        stage.classList.toggle('is-video', isVideo);
        imgEl.hidden = isVideo;
        videoWrap.hidden = !isVideo;
        if (isVideo) {
            if (iframe.getAttribute('src') !== s.src) iframe.setAttribute('src', s.src);
        } else {
            iframe.setAttribute('src', '');
            imgEl.classList.remove('is-ready');
            imgEl.src = s.src;
            imgEl.alt = s.alt;
            if (imgEl.complete && imgEl.naturalWidth) imgEl.classList.add('is-ready');
        }
        kindEl.textContent = s.kind;
        numEl.textContent = 'ПРОЕКТ ' + (p.num || pad(s.p + 1));
        countEl.textContent = (isVideo ? 'ВИДЕО ' : 'СНИМОК ') + (s.i + 1) + ' / ' + p.images.length;
        titleEl.textContent = p.title;
        descEl.textContent = p.desc;
        tagsEl.textContent = '';
        p.tags.forEach(function (t) {
            var sp = document.createElement('span');
            sp.textContent = t;
            tagsEl.appendChild(sp);
        });
        thumbsEl.textContent = '';
        thumbsEl.hidden = p.images.length < 2;
        p.images.forEach(function (im, ii) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'lb__thumb' + (ii === s.i ? ' is-active' : '');
            b.setAttribute('aria-label', 'Показать: ' + im.kind);
            if (im.type === 'video') {
                var play = document.createElement('span');
                play.className = 'lb__play';
                play.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5l11 7-11 7z"/></svg>';
                b.appendChild(play);
            } else {
                var t = document.createElement('img');
                t.src = im.src;
                t.alt = '';
                b.appendChild(t);
            }
            var lab = document.createElement('span');
            lab.textContent = im.kind;
            b.appendChild(lab);
            b.addEventListener('click', function () {
                index = flatIndexOf(s.p, ii);
                render();
            });
            thumbsEl.appendChild(b);
        });
        [index + 1, index - 1].forEach(function (i) {
            var n = slides[(i + slides.length) % slides.length];
            if (n.type === 'image') {
                var pre = new Image();
                pre.src = n.src;
            }
        });
    }

    function open(i) {
        index = i;
        render();
        lastFocus = document.activeElement;
        if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
        overlay.hidden = false;
        requestAnimationFrame(function () { overlay.classList.add('is-open'); });
        document.body.classList.add('lb-lock');
        document.addEventListener('keydown', onKey);
        closeBtn.focus();
    }

    function close() {
        overlay.classList.remove('is-open');
        document.body.classList.remove('lb-lock');
        document.removeEventListener('keydown', onKey);
        iframe.setAttribute('src', '');
        hideTimer = setTimeout(function () { overlay.hidden = true; hideTimer = null; }, 260);
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function step(d) {
        index = (index + d + slides.length) % slides.length;
        render();
    }

    function onKey(e) {
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowRight') step(1);
        else if (e.key === 'ArrowLeft') step(-1);
    }

    projects.forEach(function (p, pi) {
        p.el.classList.add('has-zoom');
        p.el.setAttribute('tabindex', '0');
        p.el.setAttribute('role', 'button');
        p.el.setAttribute('aria-label', 'Открыть проект: ' + p.title);
        p.el.addEventListener('click', function (e) { if (e.target.closest('a')) return; open(flatIndexOf(pi, 0)); });
        p.el.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(flatIndexOf(pi, 0)); }
        });
        var vlink = p.el.querySelector('[data-video]');
        if (vlink) {
            vlink.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                for (var k = 0; k < slides.length; k++) {
                    if (slides[k].p === pi && slides[k].type === 'video') { open(k); break; }
                }
            });
        }
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', function () { step(-1); });
    nextBtn.addEventListener('click', function () { step(1); });
    scrim.addEventListener('click', close);

    var touchX = null;
    stage.addEventListener('touchstart', function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', function (e) {
        if (touchX === null) return;
        var dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
        touchX = null;
    }, { passive: true });
})();

// ===== ПАНЕЛЬ УПРАВЛЕНИЯ ПРОСМОТРОМ V3: ЗУМ, PINCH, СБОРКА =====
(function () {
    'use strict';
    if (window.__lbControlsV3) return;
    window.__lbControlsV3 = true;

    function injectCss() {
        if (document.getElementById('lbControlsCss')) return;
        var s = document.createElement('style');
        s.id = 'lbControlsCss';
        s.textContent =
            '.lb__head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 10px;background:#14171a;border-bottom:1px solid #2a2f36;}' +
            '.lb__tools{display:flex;align-items:center;gap:8px;}' +
            '.lb__zoombar{position:static;display:flex;align-items:center;gap:6px;background:transparent;border:0;padding:0;}' +
            '.lb__zbtn{width:38px;height:38px;border:1px solid #3a4148;border-radius:8px;background:#101214;color:#c0c0c0;font-size:16px;line-height:1;cursor:pointer;}' +
            '.lb__zlabel{min-width:46px;text-align:center;font-family:"Courier New",monospace;font-size:11px;color:#9aa3ad;}' +
            '.lb__close{position:static;width:38px;height:38px;border:1px solid #3a4148;border-radius:8px;background:#101214;color:#c0c0c0;font-size:16px;line-height:1;cursor:pointer;}';
        document.head.appendChild(s);
    }

    var tries = 0;
    function boot() {
        var overlay = document.querySelector('.lb');
        var sheet = document.querySelector('.lb__sheet');
        var stage = document.querySelector('.lb__stage');
        var img = document.querySelector('.lb__img');
        if (!overlay || !sheet || !stage || !img) {
            if (tries++ < 40) setTimeout(boot, 250);
            return;
        }
        injectCss();

        var bar = document.querySelector('.lb__zoombar');
        if (!bar) {
            bar = document.createElement('div');
            bar.className = 'lb__zoombar';
            bar.innerHTML =
                '<button class="lb__zbtn" type="button" data-z="out" aria-label="Уменьшить">−</button>' +
                '<span class="lb__zlabel">100%</span>' +
                '<button class="lb__zbtn" type="button" data-z="in" aria-label="Увеличить">+</button>' +
                '<button class="lb__zbtn" type="button" data-z="fit" aria-label="Вписать в лист">⤢</button>';
        }
        var label = bar.querySelector('.lb__zlabel');

        function assemble() {
            var head = sheet.querySelector('.lb__head');
            if (!head) {
                head = document.createElement('div');
                head.className = 'lb__head';
                sheet.insertBefore(head, sheet.firstChild);
            }
            var tools = head.querySelector('.lb__tools');
            if (!tools) {
                tools = document.createElement('div');
                tools.className = 'lb__tools';
                head.appendChild(tools);
            }
            var kind = document.querySelector('.lb__kind');
            if (kind && kind.parentNode !== head) head.insertBefore(kind, tools);
            if (bar.parentNode !== tools) tools.appendChild(bar);
            var close = document.querySelector('.lb__close');
            if (close && close.parentNode !== tools) tools.appendChild(close);
            var prev = document.querySelector('.lb__prev');
            var next = document.querySelector('.lb__next');
            if (prev && prev.parentNode !== stage) stage.appendChild(prev);
            if (next && next.parentNode !== stage) stage.appendChild(next);
        }
        assemble();

        var scale = 1, tx = 0, ty = 0;
        var dragging = false, sx = 0, sy = 0, ox = 0, oy = 0;
        var pointers = {}, pointerCount = 0, pinchDist = 0, pinchMid = null;

        function clampPan() {
            var mx = Math.max(0, (img.offsetWidth * scale - img.offsetWidth) / 2 + 40);
            var my = Math.max(0, (img.offsetHeight * scale - img.offsetHeight) / 2 + 40);
            tx = Math.min(mx, Math.max(-mx, tx));
            ty = Math.min(my, Math.max(-my, ty));
        }
        function apply() {
            img.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')';
            img.classList.toggle('is-zoomed', scale > 1);
            label.textContent = Math.round(scale * 100) + '%';
            bar.hidden = img.hidden;
        }
        function setScale(s) {
            scale = Math.min(6, Math.max(1, s));
            if (scale === 1) { tx = 0; ty = 0; }
            clampPan();
            apply();
        }
        function reset() {
            scale = 1; tx = 0; ty = 0;
            dragging = false; pinchDist = 0; pinchMid = null;
            img.classList.remove('is-instant', 'is-dragging');
            apply();
        }
        function list() { var a = []; for (var k in pointers) a.push(pointers[k]); return a; }
        function dist2(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
        function mid2(a, b) { return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }

        bar.addEventListener('click', function (e) {
            var b = e.target.closest('[data-z]');
            if (!b) return;
            e.stopPropagation();
            img.classList.remove('is-instant');
            var z = b.getAttribute('data-z');
            if (z === 'in') setScale(scale * 1.4);
            else if (z === 'out') setScale(scale / 1.4);
            else reset();
        });

        stage.addEventListener('wheel', function (e) {
            if (img.hidden) return;
            e.preventDefault();
            e.stopPropagation();
            img.classList.add('is-instant');
            setScale(scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15));
        }, { passive: false });

        img.addEventListener('dblclick', function (e) {
            e.stopPropagation();
            img.classList.remove('is-instant');
            if (scale > 1) reset(); else setScale(2.5);
        });

        stage.addEventListener('pointerdown', function (e) {
            if (img.hidden || e.target.closest('.lb__zoombar') || e.target.closest('.lb__head')) return;
            pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
            pointerCount++;
            if (pointerCount === 1) {
                if (scale <= 1) return;
                dragging = true;
                sx = e.clientX; sy = e.clientY; ox = tx; oy = ty;
                img.classList.add('is-dragging', 'is-instant');
            } else if (pointerCount === 2) {
                dragging = false;
                img.classList.remove('is-dragging');
                img.classList.add('is-instant');
                var p = list();
                pinchDist = dist2(p[0], p[1]);
                pinchMid = mid2(p[0], p[1]);
            }
            if (stage.setPointerCapture) { try { stage.setPointerCapture(e.pointerId); } catch (err) {} }
        });

        stage.addEventListener('pointermove', function (e) {
            if (!pointers[e.pointerId]) return;
            pointers[e.pointerId].x = e.clientX;
            pointers[e.pointerId].y = e.clientY;
            if (pointerCount === 2) {
                var p = list();
                var d = dist2(p[0], p[1]);
                var m = mid2(p[0], p[1]);
                if (pinchDist > 0 && pinchMid) {
                    setScale(scale * (d / pinchDist));
                    tx += m.x - pinchMid.x;
                    ty += m.y - pinchMid.y;
                    clampPan();
                    apply();
                }
                pinchDist = d;
                pinchMid = m;
            } else if (dragging && pointerCount === 1) {
                tx = ox + (e.clientX - sx);
                ty = oy + (e.clientY - sy);
                clampPan();
                apply();
            }
        });

        function release(e) {
            if (!pointers[e.pointerId]) return;
            delete pointers[e.pointerId];
            pointerCount = Math.max(0, pointerCount - 1);
            if (pointerCount < 2) { pinchDist = 0; pinchMid = null; }
            if (pointerCount === 1) {
                var p = list()[0];
                dragging = scale > 1;
                sx = p.x; sy = p.y; ox = tx; oy = ty;
            }
            if (pointerCount === 0) {
                dragging = false;
                img.classList.remove('is-dragging');
            }
        }
        stage.addEventListener('pointerup', release);
        stage.addEventListener('pointercancel', release);

        function guard(e) { if (scale > 1 || pointerCount > 1) e.stopPropagation(); }
        img.addEventListener('touchstart', guard, { capture: true, passive: true });
        img.addEventListener('touchend', guard, { capture: true, passive: true });

        ['gesturestart', 'gesturechange', 'gestureend'].forEach(function (t) {
            stage.addEventListener(t, function (e) { e.preventDefault(); }, { passive: false });
        });

        document.addEventListener('keydown', function (e) {
            if (overlay.hidden || img.hidden) return;
            if (e.key === '+' || e.key === '=') { img.classList.remove('is-instant'); setScale(scale * 1.4); }
            else if (e.key === '-' || e.key === '_') { img.classList.remove('is-instant'); setScale(scale / 1.4); }
            else if (e.key === '0') reset();
        });

        new MutationObserver(function () { assemble(); reset(); }).observe(overlay, { attributes: true, attributeFilter: ['hidden'] });
        new MutationObserver(reset).observe(img, { attributes: true, attributeFilter: ['src', 'hidden'] });

        apply();
    }
    boot();
})();



// ===== ПОДПИСЬ ПРОСМОТРА: ВИДЕО И СПЕЦИФИКАЦИЯ =====
(function () {
    'use strict';
    if (window.__lbCaptionV5) return;
    window.__lbCaptionV5 = true;

    function videoLinkOf(card) {
        var marked = card.querySelector('[data-vk]');
        if (marked && marked.getAttribute('href')) return marked;
        var links = card.querySelectorAll('a.portfolio-video[href]');
        for (var i = 0; i < links.length; i++) {
            var href = links[i].getAttribute('href') || '';
            if (/^https?:\/\/(www\.)?(vk\.com|vk\.ru|vkvideo\.ru)\//i.test(href) && /video/i.test(href)) {
                return links[i];
            }
        }
        return null;
    }

    function currentCard() {
        var cards = [].slice.call(document.querySelectorAll('.portfolio-card'));
        var img = document.querySelector('.lb__img');
        if (img && img.getAttribute('src')) {
            var src = img.getAttribute('src');
            for (var i = 0; i < cards.length; i++) {
                var imgs = cards[i].querySelectorAll('.portfolio-img img');
                for (var j = 0; j < imgs.length; j++) {
                    if (imgs[j].getAttribute('src') === src) return cards[i];
                }
            }
        }
        var numEl = document.querySelector('.lb__num');
        var n = parseInt((numEl ? numEl.textContent : '').replace(/\D/g, ''), 10);
        var mc = cards.filter(function (c) { return c.querySelector('.portfolio-img img'); });
        if (n >= 1 && n <= mc.length) return mc[n - 1];
        return null;
    }

    function build() {
        var overlay = document.querySelector('.lb');
        var caption = document.querySelector('.lb__caption');
        var titleEl = document.querySelector('.lb__title');
        if (!overlay || overlay.hidden || !caption || !titleEl) return;
        var card = currentCard();
        if (!card) return;
        var h4 = card.querySelector('h4');
        var key = h4 ? h4.textContent.trim() : '';
        var extra = caption.querySelector('.lb__extra');
        if (extra && extra.getAttribute('data-key') === key) return;
        if (extra) extra.remove();

        var vk = videoLinkOf(card);
        var specs = card.querySelector('.portfolio-specs');
        var specsText = specs ? specs.textContent.trim() : '';
        if (!vk && !specsText) return;

        var wrap = document.createElement('div');
        wrap.className = 'lb__extra';
        wrap.setAttribute('data-key', key);

        if (vk) {
            var actions = document.createElement('div');
            actions.className = 'lb__actions';
            var a = document.createElement('a');
            a.className = 'lb__cta lb__cta--video';
            a.href = vk.getAttribute('href');
            a.target = '_blank';
            a.rel = 'noopener';
            a.textContent = 'Смотреть видео в ВК ↗';
            actions.appendChild(a);
            wrap.appendChild(actions);
        }

        if (specsText) {
            var sp = document.createElement('p');
            sp.className = 'lb__specs';
            sp.textContent = specsText;
            wrap.appendChild(sp);
        }

        caption.insertBefore(wrap, titleEl.nextSibling);
    }

    setInterval(build, 200);
    document.addEventListener('click', function () {
        setTimeout(build, 60);
        setTimeout(build, 260);
    }, true);
})();


// ===== ФОРМА КОНТАКТОВ: ОТПРАВКА НА ПОЧТУ (ПРИОРИТЕТНАЯ) =====
(function () {
    'use strict';
    var WEB3FORMS_KEY = 'baa6cb7d-a8a8-459a-a4f6-75a39de83504';
    var busy = false;

    function setStatus(text, kind) {
        var s = document.getElementById('contactStatus');
        if (!s) return;
        s.textContent = text;
        s.className = 'form-status' + (kind ? ' ' + kind : '');
    }

    function process(form) {
        if (busy) return;
        if (!form.checkValidity()) { form.reportValidity(); return; }
        var btn = form.querySelector('button[type="submit"]');
        var original = btn ? btn.textContent : '';
        busy = true;
        if (btn) { btn.disabled = true; btn.textContent = 'Отправляем…'; }
        setStatus('', '');

        var fd = new FormData(form);
        fd.append('access_key', WEB3FORMS_KEY);
        fd.append('subject', 'Заявка с сайта ANTARES');
        fd.append('from_name', 'Сайт ANTARES');
        fd.append('bot', '');

        fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: fd,
            headers: { 'Accept': 'application/json' }
        })
        .then(function (r) { return r.json(); })
        .then(function (j) {
            if (j.success) {
                setStatus('Заявка отправлена! Ответим в течение рабочего дня.', 'ok');
                form.reset();
            } else {
                setStatus('Не удалось отправить. Напишите нам в ВК — контакты выше.', 'err');
            }
        })
        .catch(function () {
            setStatus('Ошибка сети. Проверьте подключение или напишите нам в ВК.', 'err');
        })
        .then(function () {
            busy = false;
            if (btn) { btn.disabled = false; btn.textContent = original; }
        });
    }

    // Перехватываем клик и submit раньше любых старых обработчиков
    document.addEventListener('click', function (e) {
        var t = e.target;
        if (!t || !t.closest) return;
        var b = t.closest('#contactForm button[type="submit"]');
        if (!b) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        var f = document.getElementById('contactForm');
        if (f) process(f);
    }, true);

    document.addEventListener('submit', function (e) {
        if (!e.target || e.target.id !== 'contactForm') return;
        e.preventDefault();
        e.stopImmediatePropagation();
        process(e.target);
    }, true);
})();
// ===== ЦЕЛИ ЯНДЕКС.МЕТРИКИ =====
(function () {
    'use strict';
    var YM_ID = 115059386;

    function goal(id) {
        if (!YM_ID || typeof window.ym !== 'function') return;
        try { window.ym(YM_ID, 'reachGoal', id); } catch (e) {}
    }

    var status = document.getElementById('contactStatus');
    if (status) {
        new MutationObserver(function () {
            if (/Заявка отправлена/.test(status.textContent)) goal('form_sent');
        }).observe(status, { childList: true, characterData: true, subtree: true });
    }

    var lb = document.querySelector('.lb');
    if (lb) {
        new MutationObserver(function () {
            if (!lb.hidden) goal('portfolio_open');
        }).observe(lb, { attributes: true, attributeFilter: ['hidden'] });
    }

    document.addEventListener('click', function (e) {
        var t = e.target;
        if (!t || !t.closest) return;
        if (t.closest('[data-vk-action], a.portfolio-video[href*="vk"]')) goal('vk_video');
        else if (t.closest('a[href*="portfolio.html"]')) goal('to_portfolio');
    }, true);
})();

// ===== ПРОИЗВОДИТЕЛЬНОСТЬ: ЛЕНИВАЯ ЗАГРУЗКА ФОТО =====
(function () {
    'use strict';
    var imgs = document.querySelectorAll('img');
    for (var i = 0; i < imgs.length; i++) {
        var im = imgs[i];
        if (im.closest('.hero') || im.closest('.doc-top') || im.closest('.err-drawing')) continue;
        if (!im.hasAttribute('loading')) im.setAttribute('loading', 'lazy');
        if (!im.hasAttribute('decoding')) im.setAttribute('decoding', 'async');
    }
})();
