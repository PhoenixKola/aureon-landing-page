'use client';
import {useEffect, useRef} from 'react';
import type {GymSceneApi} from './gym-scene';
import type {HeroShot, HeroTheme} from './scene-config';

const PLAYED_KEY = 'aureon-hero-played';

function effectiveTheme(): HeroTheme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

/**
 * True when WebGL would run on a software renderer (GPU process crashed, GPU blocklisted, no GPU, VM): the scene would
 * crawl there, so the finished still is shown instead. `aureon-force-webgl` in localStorage overrides it for tests.
 */
function softwareRendered(): boolean {
  try { if (localStorage.getItem('aureon-force-webgl') === '1') return false; } catch { /* storage may be blocked */ }
  try {
    const gl = document.createElement('canvas').getContext('webgl2', {failIfMajorPerformanceCaveat: true});
    if (!gl) return true;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /swiftshader|llvmpipe|softpipe|basic render|software|warp/i.test(name);
  } catch { return false; }
}

declare global { interface Window { __aureonHeroCapture?: (type?: string, quality?: number) => string } }

/** Real-time WebGL assembly. Loaded after first paint; the HTML hero never depends on it. */
export function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const root = document.documentElement;
    const media = canvas.closest('.hero-media');
    const frozen = /^#hero-t=(\d+)$/.exec(location.hash);
    const shot = /^#hero-shot=(plates|bench|trainer|entrance|ceiling)$/.exec(location.hash)?.[1] as HeroShot | undefined;
    const idleAt = /^#hero-idle=(\d+(?:\.\d+)?)$/.exec(location.hash);
    const capture = location.hash === '#hero-still' || !!shot || !!frozen || !!idleAt;
    // Static mode (reduced motion, Save-Data) shows the theme stills: no three.js, no GPU context.
    // A repeat visit with motion allowed ('hero-live') loads the settled scene over the still and keeps it alive.
    const live = root.classList.contains('hero-live');
    if (root.classList.contains('hero-static') && !capture && !live) return;

    let api: GymSceneApi | null = null;
    let cancelled = false;
    const fallback = () => { media?.classList.add('is-fallback'); root.classList.add('hero-settled'); };
    // Capture routes skip this so stills and evidence frames can still be rendered headlessly.
    if (!capture && softwareRendered()) { fallback(); return; }
    const firstFrame = () => {
      media?.classList.add('is-live');
      root.classList.add('hero-running');
      // Marked as played as soon as it starts, so a locale switch mid-assembly does not replay it.
      if (!capture) try { sessionStorage.setItem(PLAYED_KEY, '1'); } catch { /* storage may be blocked */ }
    };

    import('./gym-scene').then(({createGymScene}) => {
      if (cancelled) return;
      try {
        api = createGymScene(canvas, {
          theme: effectiveTheme(),
          instant: location.hash === '#hero-still' || !!shot || !!idleAt || live,
          idle: !capture,
          freezeAt: frozen ? Number(frozen[1]) : undefined,
          idleAt: idleAt ? Number(idleAt[1]) : undefined,
          shot,
          onFirstFrame: firstFrame,
          onSettled: () => root.classList.add('hero-settled'),
        });
        api.setStory(story);
        syncActive();
      } catch { fallback(); return; }
      if (capture) window.__aureonHeroCapture = (type, q) => api!.capture(type, q);
    }).catch(fallback);

    const onTheme = () => api?.setTheme(effectiveTheme());
    const themeObserver = new MutationObserver(onTheme);
    themeObserver.observe(root, {attributes: true, attributeFilter: ['data-theme']});
    const resizeObserver = new ResizeObserver(() => api?.resize());
    resizeObserver.observe(canvas);
    // The living loop only runs while the hero is on screen and not yet covered by the next section.
    let story = 0, covered = false, onScreen = true;
    const syncActive = () => api?.setActive(onScreen && !covered);
    const viewObserver = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; syncActive(); });
    viewObserver.observe(canvas);
    canvas.addEventListener('webglcontextlost', fallback);
    const onStory = (e: Event) => {
      const detail = (e as CustomEvent<{story: number; covered: boolean}>).detail;
      story = detail.story;
      api?.setStory(story);
      if (detail.covered !== covered) { covered = detail.covered; syncActive(); }
    };
    window.addEventListener('aureon:story', onStory);

    return () => {
      cancelled = true;
      themeObserver.disconnect();
      resizeObserver.disconnect();
      viewObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', fallback);
      window.removeEventListener('aureon:story', onStory);
      api?.dispose();
    };
  }, []);
  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true"/>;
}
