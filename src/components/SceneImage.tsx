type Scene = 'bench' | 'ceiling' | 'entrance' | 'plates' | 'trainer';

/** A gym still in both themes. The inactive theme is display:none, so lazy loading never fetches it. */
export function SceneImage({scene, sizes, alt = ''}: {scene: Scene; sizes: string; alt?: string}) {
  return <>{(['dark', 'light'] as const).map(theme => {
    const base = `/assets/scenes/${scene}-${theme}`;
    return <img key={theme} className={`theme-img theme-img-${theme}`} loading="lazy" decoding="async" sizes={sizes}
      srcSet={`${base}-720.webp 720w, ${base}.webp 1200w`} src={`${base}.webp`} alt={alt} width={1200} height={1500}/>;
  })}</>;
}
export type {Scene};
