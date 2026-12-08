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

// ===== ЗУМ И ПАНОРАМА В ПРОСМОТРЕ =====
(function () {
    'use strict';
    var overlay = document.querySelector('.lb');
    var stage = document.querySelector('.lb__stage');
    var img = document.querySelector('.lb__img');
    if (!overlay || !stage || !img) return;

    var bar = document.createElement('div');
    bar.className = 'lb__zoombar';
    bar.innerHTML =
        '<button class="lb__zbtn" type="button" data-z="out" aria-label="Уменьшить">−</button>' +
        '<span class="lb__zlabel">100%</span>' +
        '<button class="lb__zbtn" type="button" data-z="in" aria-label="Увеличить">+</button>' +
        '<button class="lb__zbtn" type="button" data-z="fit" aria-label="Вписать в лист">⤢</button>';
    stage.appendChild(bar);
    var label = bar.querySelector('.lb__zlabel');

    var scale = 1, tx = 0, ty = 0;
    var dragging = false, sx = 0, sy = 0, ox = 0, oy = 0;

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
        img.classList.remove('is-instant', 'is-dragging');
        apply();
    }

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
        if (img.hidden || scale <= 1 || e.target.closest('.lb__zoombar')) return;
        dragging = true;
        sx = e.clientX; sy = e.clientY; ox = tx; oy = ty;
        img.classList.add('is-dragging', 'is-instant');
        if (stage.setPointerCapture) stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener('pointermove', function (e) {
        if (!dragging) return;
        tx = ox + (e.clientX - sx);
        ty = oy + (e.clientY - sy);
        clampPan();
        apply();
    });
    function endDrag() { dragging = false; img.classList.remove('is-dragging'); }
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    function guard(e) { if (scale > 1) e.stopPropagation(); }
    img.addEventListener('touchstart', guard, { capture: true, passive: true });
    img.addEventListener('touchend', guard, { capture: true, passive: true });

    document.addEventListener('keydown', function (e) {
        if (overlay.hidden || img.hidden) return;
        if (e.key === '+' || e.key === '=') { img.classList.remove('is-instant'); setScale(scale * 1.4); }
        else if (e.key === '-' || e.key === '_') { img.classList.remove('is-instant'); setScale(scale / 1.4); }
        else if (e.key === '0') reset();
    });

    new MutationObserver(reset).observe(img, { attributes: true, attributeFilter: ['src', 'hidden'] });

    apply();
})();

// ===== СПЕЦИФИКАЦИЯ И ДЕЙСТВИЯ В ПОДПИСИ ПРОСМОТРА =====
(function () {
    'use strict';
    var caption = document.querySelector('.lb__caption');
    var titleEl = document.querySelector('.lb__title');
    var numEl = document.querySelector('.lb__num');
    if (!caption || !titleEl || !numEl) return;
    var cards = [].slice.call(document.querySelectorAll('.portfolio-card'));

    function sync() {
        var num = (numEl.textContent || '').replace('ПРОЕКТ', '').trim();
        var card = null;
        for (var i = 0; i < cards.length; i++) {
            var n = cards[i].querySelector('.portfolio-num');
            if (n && n.textContent.trim() === num) { card = cards[i]; break; }
        }
        var old = caption.querySelector('.lb__extra');
        if (old) old.remove();
        if (!card) return;

        var wrap = document.createElement('div');
        wrap.className = 'lb__extra';

        var specs = card.querySelector('.portfolio-specs');
        if (specs && specs.textContent.trim()) {
            var sp = document.createElement('p');
            sp.className = 'lb__specs';
            sp.textContent = specs.textContent.trim();
            wrap.appendChild(sp);
        }

        var actions = document.createElement('div');
        actions.className = 'lb__actions';
        var v = card.querySelector('[data-video-file], [data-video]');
        if (v) {
            var a = document.createElement('a');
            a.className = 'lb__cta';
            a.href = v.getAttribute('href');
            a.target = '_blank';
            a.rel = 'noopener';
            a.textContent = 'Смотреть видео ↗';
            actions.appendChild(a);
        }
        var k = document.createElement('a');
        k.className = 'lb__cta lb__cta--primary';
        k.href = 'index.html#contacts';
        k.textContent = 'Запросить КП →';
        actions.appendChild(k);
        wrap.appendChild(actions);

        caption.appendChild(wrap);
    }

    new MutationObserver(sync).observe(titleEl, { childList: true, characterData: true, subtree: true });
    sync();
})();
