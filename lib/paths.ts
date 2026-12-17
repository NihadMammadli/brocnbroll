/**
 * Where the site and its pictures live. All of it is set at build time; locally
 * everything is empty, which is right for `next dev`.
 *
 *   NEXT_PUBLIC_SITE_URL    the origin, for canonicals and share cards
 *   NEXT_PUBLIC_BASE_PATH   "/brocnbroll" on a GitHub Pages preview, else empty
 *   NEXT_PUBLIC_MEDIA_URL   where public/img/ and film/ have been uploaded, such as
 *                           https://media.brocnbroll.be (Cloudflare R2) or
 *                           https://s3.damla-group.com/brocnbroll (RustFS).
 *                           Empty = the pictures travel with the site.
 *   NEXT_PUBLIC_NOINDEX     "true" on previews, so they never compete in search
 */
const trim = (v: string | undefined) => (v ?? '').replace(/\/+$/, '');

export const BASE_PATH = trim(process.env.NEXT_PUBLIC_BASE_PATH);
export const SITE_URL = trim(process.env.NEXT_PUBLIC_SITE_URL) || 'https://brocnbroll.be';
export const MEDIA_URL = trim(process.env.NEXT_PUBLIC_MEDIA_URL);
export const NOINDEX = process.env.NEXT_PUBLIC_NOINDEX === 'true';

export const asset = (path: string) => `${BASE_PATH}${path}`;
export const absolute = (path: string) => `${SITE_URL}${asset(path)}`;
/** A picture file: on the media server when there is one, beside the site otherwise. */
export const media = (file: string) => (MEDIA_URL ? `${MEDIA_URL}/img/${file}` : asset(`/img/${file}`));
export const mediaFilm = (file: string) => (MEDIA_URL ? `${MEDIA_URL}/film/${file}` : asset(`/film/${file}`));
export const absoluteMedia = (file: string) => (MEDIA_URL ? media(file) : absolute(`/img/${file}`));
