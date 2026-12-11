
  const navbar = document.getElementById('navbar');
    const menu = document.getElementById('menu');
    const menuBtn = document.getElementById('menuBtn');
    const hero = document.querySelector('.thriller-bg');
    const spotlight = document.getElementById('spotlight');

    // Shrink NAV
    const onScroll = () => { navbar.dataset.small = String(window.scrollY > 40); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Toggle NAV
    menuBtn.addEventListener('click', () => {
      const open = menu.classList.toggle('hidden') === false;
      menuBtn.setAttribute('aria-expanded', String(open));
    });

    // Cursor nyala
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      spotlight.style.setProperty('--x', `${e.clientX - rect.left}px`);
      spotlight.style.setProperty('--y', `${e.clientY - rect.top}px`);
      spotlight.style.opacity = '1';
    });

    hero.addEventListener('mouseleave', () => {
      spotlight.style.opacity = '0';
    });

    // Close mobile menu when clicking nav links
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

// CONTACT

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const MY_EMAIL = 'angkasaksatria@gmail.com'; 

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const subject = contactForm.subject.value.trim() || 'Portfolio contact';
  const message = contactForm.message.value.trim();

  // Basic validation
  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    formStatus.textContent = 'Please fill in your name, a valid email, and a message.';
    formStatus.classList.add('text-red-400');
    return;
  }
  formStatus.classList.remove('text-red-400');

  const body = `${message}\n\n— ${name} (${email})`;
  window.location.href =
    `mailto:${MY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  formStatus.textContent = 'Opening your email app...';
  contactForm.reset();
});


//  ANIMASI
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scroll reveal for every [data-reveal] element
    const revealEls = document.querySelectorAll('[data-reveal]');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(el => el.classList.add('is-visible'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target); // play once
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
      revealEls.forEach(el => io.observe(el));
    }

    // Typewriter: types, pauses, deletes, then moves to the next phrase
    const typeEl = document.getElementById('typewriter');
    if (typeEl && !reduceMotion) {
      const phrases = [
        'A young upcoming Web-Developer',
        'Front-End enthusiast',
        'A Nigga that likes to Hoop',
        'A Loyal Feminist since 2023',
        
      ];
      let p = 0, i = 0, deleting = false;

      const tick = () => {
        const word = phrases[p];
        i += deleting ? -1 : 1;
        typeEl.textContent = word.slice(0, i);

        let delay = deleting ? 35 : 70;
        if (!deleting && i === word.length) { deleting = true; delay = 2000; }
        else if (deleting && i === 0)       { deleting = false; p = (p + 1) % phrases.length; delay = 450; }
        setTimeout(tick, delay);
      };

      typeEl.textContent = '';
      setTimeout(tick, 1300); 
    }
