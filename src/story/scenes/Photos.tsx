import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { scroller } from '../content';

/* ───────── His own photos, as prints on a table. Drop files in src/assets/photos and they appear here, in name order.
   The file name is the caption ("1-tea hills, last light.webp" reads "Tea hills, last light"). No photos, no section. ───────── */
const FILES = import.meta.glob<string>('../../assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true, import: 'default' });
const ROLL = Object.entries(FILES).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true })).map(([path, src]) => {
  const words = path.split('/').pop()!.replace(/\.\w+$/, '').replace(/^\d+[-_ ]+/, '').replace(/[-_]+/g, ' ').trim();
  return { src, caption: words.charAt(0).toUpperCase() + words.slice(1) };
});
/** How each print lies: tilt, and how far it has slid down the table. */
const LIE = [{ tilt: -3, slid: 0 }, { tilt: 2.4, slid: 56 }, { tilt: -1.8, slid: 14 }];

export function Photos() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(0);
  if (!ROLL.length) return null;
  const show = (i: number) => { setOpen(i); dialog.current!.showModal(); scroller.lenis?.stop(); };
  const print = 'bg-[#f1eada] p-2.5 pb-3 md:p-3.5 md:pb-4';
  return (
    <div className="mb-24 mt-14 md:mb-36">
      <div className="flex flex-col gap-7 md:grid md:grid-cols-3 md:items-start md:gap-8">
        {ROLL.map((p, i) => (
          <motion.button key={p.src} type="button" onClick={() => show(i)} aria-label={`${p.caption}. Look closer`} data-cursor="none"
            className={`block w-[86%] text-left odd:self-start even:self-end md:w-full md:mt-[var(--slid)] ${print} shadow-[0_14px_30px_rgba(0,0,0,0.45)]`} style={{ '--slid': `${LIE[i % 3].slid}px` } as React.CSSProperties}
            initial={{ opacity: 0, y: 90, rotate: i % 2 ? 9 : -9 }} whileInView={{ opacity: 1, y: 0, rotate: LIE[i % 3].tilt }} whileHover={{ rotate: 0, scale: 1.025 }} viewport={{ once: true, amount: 0.15 }} transition={{ type: 'spring', stiffness: 120, damping: 16, delay: i * 0.08 }}>
            <img src={p.src} alt={p.caption} loading="lazy" width={1000} height={1250} className="aspect-[4/5] w-full object-cover" />
            <span className="f-hand mt-2.5 block text-[clamp(17px,1.6vw,23px)] leading-tight text-[#12100e]">{p.caption}</span>
          </motion.button>
        ))}
      </div>
      <dialog ref={dialog} aria-label={ROLL[open].caption} data-lenis-prevent onClose={() => scroller.lenis?.start()} onClick={() => dialog.current!.close()} className="m-auto max-h-none max-w-none cursor-zoom-out bg-transparent p-0 backdrop:bg-[rgba(8,9,14,0.9)]">
        <div className={print}>
          <img src={ROLL[open].src} alt={ROLL[open].caption} className="block max-h-[80svh] max-w-[88vw]" />
          <div className="mt-2.5 flex items-baseline justify-between gap-6 text-[#12100e]"><span className="f-hand text-xl leading-tight">{ROLL[open].caption}</span><button type="button" className="t-label underline underline-offset-4">Close</button></div>
        </div>
      </dialog>
    </div>
  );
}
