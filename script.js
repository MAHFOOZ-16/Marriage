document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);

  /* ============ AMBIENT PETALS ============ */
  const petalField = document.getElementById('petalField');
  if (!reduceMotion && petalField) {
    const PETAL_COUNT = 18;
    for (let i = 0; i < PETAL_COUNT; i++) {
      const petal = document.createElement('div');
      const isRose = Math.random() > 0.35;
      petal.className = 'petal ' + (isRose ? 'petal--rose' : 'petal--leaf');

      const width = isRose ? 12 + Math.random() * 8 : 9 + Math.random() * 6;
      const height = width * (0.65 + Math.random() * 0.2);
      petal.style.width = width + 'px';
      petal.style.height = height + 'px';
      petal.style.left = Math.random() * 100 + 'vw';

      const startRotation = Math.random() * 360;
      petal.style.transform = `rotate(${startRotation}deg)`;
      petalField.appendChild(petal);

      const duration = 15 + Math.random() * 14;
      const delay = Math.random() * -duration;
      const drift = (Math.random() - 0.5) * 220;
      const spin = (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 360);

      gsap.set(petal, { y: '-6vh' });
      gsap.to(petal, {
        y: '110vh',
        x: `+=${drift}`,
        rotation: `+=${spin}`,
        duration: duration,
        delay: delay,
        ease: 'none',
        repeat: -1
      });
      gsap.to(petal, {
        opacity: 0.2 + Math.random() * 0.45,
        duration: 3 + Math.random() * 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }
  }

  /* ============ CURTAIN GATE ============ */
  const gate = document.getElementById('gate');
  const main = document.getElementById('main');
  const gateHit = document.getElementById('gateHit');
  document.body.classList.add('gate-open');

  // reuse the hero logo's embedded image for the gate stamp, no need to duplicate the data
  const heroLogoImg = document.querySelector('.monogram__logo');
  const gateStampImg = document.getElementById('gateStampImg');
  if (heroLogoImg && gateStampImg) {
    gateStampImg.src = heroLogoImg.src;
  }

  let idleTweens = [];
  if (!reduceMotion) {
    // entrance: stamp and copy settle softly into place when the page loads
    gsap.from('.gate__stamp', { scale: 0.6, opacity: 0, duration: 0.9, ease: 'back.out(1.7)', delay: 0.15 });
    gsap.from('.gate__eyebrow, .gate__cta', { y: 12, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', delay: 0.4 });

    // idle: the drapes breathe very slightly, like heavy fabric in still air
    idleTweens.push(
      gsap.to('#curtainLeft', { scaleX: 1.006, transformOrigin: 'left center', duration: 3.6, yoyo: true, repeat: -1, ease: 'sine.inOut' }),
      gsap.to('#curtainRight', { scaleX: 1.006, transformOrigin: 'right center', duration: 3.6, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1.8 }),
      gsap.to('.gate__stamp', { y: -5, duration: 2.6, yoyo: true, repeat: -1, ease: 'sine.inOut' })
    );
  }

  function openGate() {
    gateHit.removeEventListener('click', openGate);
    gateHit.style.pointerEvents = 'none';
    document.querySelector('.gate__cta').style.animation = 'none';

    // hand the idle motion off to the open timeline so nothing fights over transforms
    idleTweens.forEach((t) => t.kill());
    gsap.set('#curtainLeft, #curtainRight', { scaleX: 1 });

    const tl = gsap.timeline({
      onComplete: () => {
        gate.style.display = 'none';
        document.body.classList.remove('gate-open');
      }
    });

    // the stamp presses in like a seal being released, then the tie loosens and copy dissolves
    tl.to('.gate__stamp', { scale: 0.92, duration: 0.14, ease: 'power2.out' }, 0)
      .to('.gate__stamp', { scale: 0.6, opacity: 0, duration: 0.4, ease: 'power2.in' }, 0.14)
      .to('.gate__tie', { scale: 0.4, opacity: 0, duration: 0.35, ease: 'power2.in', transformOrigin: '50% 50%' }, 0.05)
      .to('.gate__eyebrow, .gate__cta, .gate__backdrop', { y: -10, opacity: 0, duration: 0.4, ease: 'power2.out' }, 0.05);

    // heavy fabric takes a beat to gather before it sweeps open, with a slight stagger between sides
    tl.to('#curtainLeft', { xPercent: 2, duration: 0.28, ease: 'power1.inOut' }, 0.18)
      .to('#curtainRight', { xPercent: -2, duration: 0.28, ease: 'power1.inOut' }, 0.22)
      .to('#curtainLeft', { xPercent: -103, duration: 1.25, ease: 'power3.inOut' }, 0.46)
      .to('#curtainRight', { xPercent: 103, duration: 1.25, ease: 'power3.inOut' }, 0.52);

    // hero content pops up into view while the curtains are still finishing their sweep
    tl.call(() => {
      main.removeAttribute('aria-hidden');
      playHeroReveal();
    }, null, 1.0)
      .to(gate, { autoAlpha: 0, duration: 0.45, ease: 'power2.inOut' }, 1.35);
  }

  if (reduceMotion) {
    gateHit.addEventListener('click', () => {
      gate.style.display = 'none';
      document.body.classList.remove('gate-open');
      main.removeAttribute('aria-hidden');
      playHeroReveal();
    });
  } else {
    gateHit.addEventListener('click', openGate);
  }

  /* ============ HERO REVEAL (on gate open) ============ */
  function playHeroReveal() {
    const heroEls = document.querySelectorAll('.hero [data-reveal]');
    gsap.set(heroEls, { scale: 0.88 });
    gsap.to(heroEls, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.9,
      stagger: 0.13,
      ease: 'back.out(1.6)'
    });
    gsap.from('.corner-vine', {
      opacity: 0,
      scale: 0.7,
      duration: 1.2,
      stagger: 0.1,
      ease: 'power2.out',
      delay: 0.25
    });

    // names write themselves on, left to right, one after the other
    if (!reduceMotion) {
      gsap.to('.name', {
        clipPath: 'inset(-80% 0% -80% 0)',
        duration: 0.7,
        stagger: 0.35,
        delay: 0.25,
        ease: 'power2.inOut'
      });
    }
  }

  /* ============ SCROLL REVEALS (rest of page) ============ */
  const revealTargets = document.querySelectorAll('main :not(.hero) [data-reveal]');
  revealTargets.forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true
      }
    });
  });

  document.querySelectorAll('.divider__path').forEach((path) => {
    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1.4,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: path,
        start: 'top 90%',
        once: true
      }
    });
  });

  gsap.utils.toArray('.event-card').forEach((card, i) => {
    gsap.set(card, { y: 40, opacity: 0 });
    gsap.to(card, {
      y: 0,
      opacity: 1,
      duration: 0.9,
      delay: i * 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 88%',
        once: true
      }
    });
  });

  /* ============ COUNTDOWNS ============ */
  function pad(n) { return String(n).padStart(2, '0'); }

  function initCountdown(containerId, targetIso) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const targetTime = new Date(targetIso).getTime();
    const nums = {
      days: container.querySelector('[data-unit="days"]'),
      hours: container.querySelector('[data-unit="hours"]'),
      mins: container.querySelector('[data-unit="mins"]'),
      secs: container.querySelector('[data-unit="secs"]')
    };

    function tick() {
      let diff = targetTime - Date.now();
      if (diff < 0) diff = 0;

      nums.days.textContent = pad(Math.floor(diff / (1000 * 60 * 60 * 24)));
      nums.hours.textContent = pad(Math.floor((diff / (1000 * 60 * 60)) % 24));
      nums.mins.textContent = pad(Math.floor((diff / (1000 * 60)) % 60));
      nums.secs.textContent = pad(Math.floor((diff / 1000) % 60));
    }

    tick();
    setInterval(tick, 1000);
  }

  initCountdown('countdown-nikah', '2026-08-07T19:30:00+05:30');
  initCountdown('countdown-valima', '2026-08-09T21:00:00+05:30');
});
