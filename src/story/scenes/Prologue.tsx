import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Clouds, Disc, Hill, PrintBackdrop } from '../art';
import { SplitChars } from '../ui';
import { CINEMA, PHONE } from '../content';

/* ───────── Ch.0 — Title: layered engraved landscape, name breaks apart on scroll ───────── */
export function Title({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);

  // Scroll choreography: created on mount so pin order matches DOM order.
  useGSAP(() => {
    // Desktop pins and scrubs; phones scrub the same breakup as the section scrolls past.
    gsap.matchMedia().add({ cinema: CINEMA, phone: PHONE }, (ctx) => {
      const { cinema, phone } = ctx.conditions!;
      if (!cinema && !phone) return;
      // GSAP would freeze the CSS -50% centring into px at load; keep it a percentage so resizes stay centred.
      gsap.set('.l-disc', { xPercent: -50, x: 0 });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: cinema ? '+=160%' : 'bottom top', scrub: 1, pin: cinema },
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
    <section id="title" ref={root} className="opening isolate relative h-[100svh] overflow-hidden bg-[var(--paper)]">
      <PrintBackdrop />
      <Disc className="l-disc absolute left-1/2 top-[8%] md:top-[-6%] md:portrait:top-[17%] w-[min(92vw,840px)] md:w-[min(69vw,840px)] -translate-x-1/2 origin-center" />
      <Hill layer="back" fill="url(#h-mag)" className="l-back absolute bottom-[14%] left-0 w-full h-[34vh] origin-bottom" />
      <Hill layer="mid" fill="url(#h-cyan)" className="l-mid absolute bottom-[6%] left-0 w-full h-[30vh] origin-bottom" />
      <Hill layer="front" fill="url(#h-light)" className="l-front absolute -bottom-[2%] left-0 w-full h-[26vh] origin-bottom" />
      <Clouds className="l-clouds overflow-visible absolute -bottom-[2%] left-0 w-full h-[20vh]" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4 -mt-[6vh]">
        <h1 className="f-serif font-black uppercase leading-[0.82] tracking-[-0.02em] text-[clamp(2.4rem,15vw,14rem)] md:text-[clamp(2.4rem,12.4vw,14rem)]">
          <span className="title-row -mt-[0.16em] block overflow-hidden pb-[0.05em] pt-[0.16em]"><SplitChars text="Sree" /></span>
          <span className="title-row -mt-[0.16em] block overflow-hidden pb-[0.05em] pt-[0.16em]"><SplitChars text="Mohanesh" /></span>
        </h1>
        <p className="title-fade f-serif italic text-[clamp(1.1rem,2.2vw,1.8rem)] mt-5 bg-[var(--paper)] px-3">
          a creator, built <span className="t-coral">line by line</span>.
        </p>
      </div>

      <div className="l-night pointer-events-none absolute inset-0 z-20 bg-[#0e0d0c] opacity-0" />
    </section>
  );
}
