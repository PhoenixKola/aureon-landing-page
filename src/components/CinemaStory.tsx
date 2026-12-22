'use client';
import {useEffect, useRef} from 'react';

export interface Chapter {id: string; num: string; label: string}

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Stiffness of the scroll follower (1/s). Touch scrolling is already smooth, so it follows more tightly than a wheel. */
const FOLLOW_WHEEL = 11, FOLLOW_TOUCH = 20;

/**
 * Scroll director for the homepage. The hero stays pinned for the length of `.hero-runway` while the camera pushes in and
 * section 02 slides over it. One smoothed value, `--story` (0..1 over that distance), drives the copy, the shade, the
 * fallback still and the WebGL camera, so they always move together:
 *  --copy   the headline leaving     --push  zoom of the still     --cover  section 02 covering the scene
 * Without JS, or with reduced motion, nothing here runs and every section simply shows its full content.
 */
export function CinemaStory({chapters, label}: {chapters: Chapter[]; label: string}) {
  const railRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const runway = document.querySelector<HTMLElement>('.hero-runway');
    const rail = railRef.current;
    const els = chapters.map(c => document.getElementById(c.id));
    const footer = document.querySelector('.footer');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const follow = matchMedia('(pointer: coarse)').matches ? FOLLOW_TOUCH : FOLLOW_WHEEL;
    let frame = 0, last = 0, story = -1, velocity = 0, written = '', moving = false;

    /** Critically damped spring: keeps its speed between wheel steps, never overshoots, same feel at 60 and 144 Hz. */
    const followStory = (target: number, now: number) => {
      if (story < 0 || !target && !story) { story = target; velocity = 0; return; }
      const dt = Math.min(Math.max(now - last, 0) / 1000, 0.05), offset = story - target;
      const pull = (velocity + follow * offset) * dt, decay = Math.exp(-follow * dt);
      story = target + (offset + pull) * decay;
      velocity = (velocity - follow * pull) * decay;
      if (Math.abs(story - target) < 0.0003 && Math.abs(velocity) < 0.003) { story = target; velocity = 0; }
    };

    const update = (now: number) => {
      frame = 0;
      const vh = window.innerHeight;
      if (runway) {
        const active = getComputedStyle(runway).getPropertyValue('--runway-on').trim() === '1' && !reduce.matches;
        const travel = runway.offsetHeight - vh;
        const target = active && travel > 0 ? clamp(-runway.getBoundingClientRect().top / travel) : 0;
        if (!moving) last = now;
        followStory(target, now);
        last = now;
        moving = story !== target;
        const covered = active && target >= 1, state = `${story.toFixed(5)}${covered}`;
        if (state !== written) {
          written = state;
          const copy = clamp(story / 0.26), cover = clamp((story - 0.47) / 0.53);
          runway.style.setProperty('--story', story.toFixed(4));
          runway.style.setProperty('--copy', (copy * copy * (3 - 2 * copy)).toFixed(4));
          runway.style.setProperty('--push', Math.pow(1.5, story).toFixed(4));
          runway.style.setProperty('--cover', cover.toFixed(4));
          runway.toggleAttribute('data-cleared', copy >= 1);
          window.dispatchEvent(new CustomEvent('aureon:story', {detail: {story, covered}}));
        }
        if (moving) schedule();
      }
      if (rail) {
        let current = -1;
        els.forEach((el, i) => { if (el && el.getBoundingClientRect().top < vh * 0.45) current = i; });
        const overFooter = !!footer && footer.getBoundingClientRect().top < vh * 0.7;
        rail.toggleAttribute('data-on', current >= 0 && !overFooter);
        rail.querySelectorAll('a').forEach((a, i) => {
          if (i === current) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
          a.toggleAttribute('data-lit', i <= current);
        });
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update(performance.now());
    window.addEventListener('scroll', schedule, {passive: true});
    window.addEventListener('resize', schedule);
    reduce.addEventListener('change', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reduce.removeEventListener('change', schedule);
      cancelAnimationFrame(frame);
    };
  }, [chapters]);

  return <nav ref={railRef} className="chapter-rail" aria-label={label}>
    <ol>{chapters.map(c => <li key={c.id}><a href={`#${c.id}`}><span><b>{c.num}</b>{c.label}</span></a></li>)}</ol>
  </nav>;
}
