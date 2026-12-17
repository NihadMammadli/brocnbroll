import type { Picture } from '@/content';

type Props = { picture: Picture | null; sizes?: string; className?: string; priority?: boolean; decorative?: boolean; draggable?: boolean };

/** Every picture on the site. Srcset, size and alt text come with the picture. */
export function Photo({ picture, sizes = '100vw', className, priority, decorative }: Props) {
  if (!picture) return null;
  return (
    <img
      className={className}
      src={picture.src}
      srcSet={picture.srcSet}
      sizes={picture.srcSet ? sizes : undefined}
      width={picture.width}
      height={picture.height}
      alt={decorative ? '' : picture.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      draggable={false}
      style={picture.blur ? { backgroundImage: `url(${picture.blur})`, backgroundSize: 'cover' } : undefined}
    />
  );
}
