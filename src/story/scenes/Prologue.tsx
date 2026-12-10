import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Clouds, Disc, Figure, Hill } from '../art';
import { SplitChars } from '../ui';
import { CINEMA } from '../content';

/* ───────── Ch.0 — Title: layered engraved landscape, name breaks apart on scroll ───────── */
export function Title({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);

  // Scroll choreography: created on mount so pin order matches DOM order.
  useGSAP(() => {
    gsap.matchMedia().add(CINEMA, () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=160%', scrub: 1, pin: true },
        defaults: { ease: 'none' },
      });
      tl.to('.title-row .split-char', {
        y: () => gsap.utils.random(-420, -160),
        x: () => gsap.utils.random(-120, 120),
        rotate: () => gsap.utils.random(-50, 50),
        opacity: 0,
        stagger: { each: 0.02, from: 'center' },
      }, 0)
        .to('.title-fade', { opacity: 0, y: -60 }, 0)
        .to('.l-disc', { scale: 2.6, yPercent: 30 }, 0)
        .to('.l-back', { yPercent: 18, scale: 1.1 }, 0)
        .to('.l-mid', { yPercent: 40, scale: 1.25 }, 0)
        .to('.l-front', { yPercent: 70, scale: 1.45 }, 0)
        .to('.l-clouds', { yPercent: 90 }, 0)
        .to('.l-night', { opacity: 1 }, 0.55);
    });
  }, { scope: root });

  // Intro once the curtain lifts.
  useGSAP(() => {
    if (!ready) return;
    gsap.from('.title-row .split-char', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.035, delay: 0.15 });
    gsap.from('.title-fade', { autoAlpha: 0, duration: 1, stagger: 0.1, delay: 0.7 });
  }, { scope: root, dependencies: [ready] });

  return (
    <section id="title" ref={root} className="relative h-[100svh] overflow-hidden bg-[var(--paper)]">
      <Disc className="l-disc absolute left-1/2 top-[8%] md:top-[-6%] w-[min(92vw,840px)] md:w-[min(69vw,840px)] -translate-x-1/2 origin-center" />
      <Hill layer="back" fill="url(#h-light)" className="l-back absolute bottom-[14%] left-0 w-full h-[34vh] origin-bottom" />
      <Hill layer="mid" fill="url(#h-mid)" className="l-mid absolute bottom-[6%] left-0 w-full h-[30vh] origin-bottom" />
      <Hill layer="front" fill="url(#h-dense)" className="l-front absolute -bottom-[2%] left-0 w-full h-[26vh] origin-bottom" />
      <Clouds className="l-clouds absolute -bottom-[2%] left-0 w-full h-[20vh]" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4 -mt-[6vh]">
        <span className="title-fade t-label mb-4 bg-[var(--paper)] px-3 py-1 border border-[var(--ink)]">The story of</span>
        <h1 className="f-serif font-black uppercase leading-[0.82] tracking-[-0.02em] text-[clamp(2.4rem,11.5vw,14rem)]">
          <span className="title-row block overflow-hidden pb-[0.04em]"><SplitChars text="Sree" /></span>
          <span className="title-row block overflow-hidden pb-[0.04em]"><SplitChars text="Mohanesh" /></span>
        </h1>
        <p className="title-fade f-serif italic text-[clamp(1.1rem,2.2vw,1.8rem)] mt-5 bg-[var(--paper)] px-3">
          a developer, built <span className="t-coral">line by line</span>.
        </p>
      </div>

      <div className="title-fade absolute bottom-[10vh] md:bottom-[4vh] left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="t-label bg-[var(--paper)] px-2">Scroll to begin</span>
        <span className="block h-10 w-px bg-[var(--ink)] animate-pulse" />
      </div>

      <div className="l-night pointer-events-none absolute inset-0 z-20 bg-[var(--ink)] opacity-0" />
    </section>
  );
}

/* ───────── Ch.1 — The Blank Screen: dark room, push-in, code types, light floods ───────── */
const CODE = ['void main() {', '  runApp(Sree());', '  // hello, world', '}'];

export function BlankScreen() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(CINEMA, () => {
      gsap.set('.cap', { opacity: 0, y: 30 });
      gsap.set('.code-line .split-char', { opacity: 0 });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=320%', scrub: 1, pin: true },
        defaults: { ease: 'power2.inOut' },
      });
      tl.to('.cap-1', { opacity: 1, y: 0, duration: 0.6 })
        .to('.glow', { opacity: 0.9, scale: 1.2, duration: 1 }, '<')
        .to('.cap-2', { opacity: 1, y: 0, duration: 0.6 }, '+=0.4')
        .to('.room', { scale: 1.9, duration: 2 }, '+=0.3')
        .to('.fig', { yPercent: 40, xPercent: -30, scale: 1.4, duration: 2 }, '<')
        .to('.cap-1, .cap-2', { opacity: 0, y: -30, duration: 0.5 }, '<')
        .to('.code-line .split-char', { opacity: 1, duration: 1.4, stagger: 0.03, ease: 'none' }, '-=0.6')
        .to('.cap-3', { opacity: 1, y: 0, duration: 0.6 }, '+=0.2')
        .fromTo('.flood', { clipPath: 'circle(0% at 50% 46%)' }, { clipPath: 'circle(150% at 50% 46%)', duration: 1.8, ease: 'power3.in' }, '+=0.5')
        .from('.flood-text', { opacity: 0, y: 40, duration: 0.6 }, '-=0.6');
    });
  }, { scope: root });

  return (
    <section id="blank" ref={root} className="relative min-h-[120svh] md:min-h-0 md:h-[100svh] overflow-hidden bg-[var(--ink)] text-[var(--paper)]">
      <div className="room absolute inset-0 origin-[50%_46%]">
        {/* floor */}
        <svg viewBox="0 0 1600 400" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-[38%]" aria-hidden>
          {Array.from({ length: 21 }, (_, i) => (
            <line key={i} x1={800} y1={0} x2={-800 + i * 160} y2={400} stroke="#f1eada" strokeWidth="1" opacity="0.18" />
          ))}
          {[40, 100, 180, 280, 400].map((y) => <line key={y} x1="0" y1={y} x2="1600" y2={y} stroke="#f1eada" strokeWidth="1" opacity="0.12" />)}
        </svg>
        {/* desk */}
        <div className="absolute left-[8%] right-[8%] top-[78%] md:top-[62%] h-[3px] bg-[var(--paper)] opacity-70" />
        <div className="glow absolute left-1/2 top-[64%] md:top-[46%] h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40"
          style={{ background: 'radial-gradient(circle, rgba(241,234,218,0.35), transparent 62%)' }} />
        {/* laptop */}
        <div className="absolute left-1/2 top-[64%] md:top-[46%] -translate-x-1/2 -translate-y-1/2 w-[min(78vw,520px)]">
          <div className="aspect-[16/10] border-2 border-[var(--paper)] bg-[#1b1814] p-[6%] shadow-[0_0_80px_rgba(241,234,218,0.18)]">
            <pre className="f-mono text-[clamp(10px,1.4vw,17px)] leading-[1.7] text-[var(--paper)] whitespace-pre">
              {CODE.map((l, i) => (
                <div key={i} className="code-line"><SplitChars text={l.replace(/ /g, ' ')} /></div>
              ))}
              <span className="inline-block w-[0.6em] h-[1.1em] bg-[var(--coral)] align-middle animate-pulse" />
            </pre>
          </div>
          <svg viewBox="0 0 520 30" className="w-[112%] -ml-[6%] block" aria-hidden>
            <path d="M30,0 L490,0 L520,26 L0,26Z" fill="#12100e" stroke="#f1eada" strokeWidth="2" />
            <path d="M30,0 L490,0 L520,26 L0,26Z" fill="url(#h-paper)" opacity="0.5" />
          </svg>
        </div>
      </div>

      <Figure className="fig absolute -bottom-[6%] -left-[4%] w-[min(46vw,520px)] origin-bottom-left hidden md:block" />

      <div className="relative z-10 md:static flex flex-col gap-4 p-6 pt-28 md:p-0">
        <p className="cap cap-1 caption md:absolute md:left-[7%] md:top-[18%]">Tirupati, 2023. A student sits in front of a <b>blank screen</b>.</p>
        <p className="cap cap-2 caption md:absolute md:right-[7%] md:top-[30%]">He doesn't know it yet — but one line of code is about to <b>change everything</b>.</p>
        <p className="cap cap-3 caption md:absolute md:right-[10%] md:bottom-[14%]">And the screen <b>answered</b>.</p>
      </div>

      <div className="flood absolute inset-0 z-20 hidden md:flex items-center justify-center bg-[var(--paper)] text-[var(--ink)]" style={{ clipPath: 'circle(0% at 50% 46%)' }}>
        <p className="flood-text f-serif italic text-[clamp(2rem,5vw,4.5rem)] text-center leading-tight px-6">
          From then on,<br />he built <span className="t-coral not-italic font-black">things</span>.
        </p>
      </div>
    </section>
  );
}
