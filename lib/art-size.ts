import type { ArtName } from './art';

/** Width and height of each drawing in lib/art.ts. Apart from it, so that the browser
    gets these few numbers and not the drawings a second time. */
export const ART_SIZE: Record<ArtName, [number, number]> = { wordmark: [1391.8, 237.6], monogram: [222.9, 324.4], corner: [173, 229.2], star: [54.4, 54.4], cocktails: [116.7, 172.1], mocktails: [115, 174.9], digestif: [55.9, 155.7], cider: [64.5, 209.3], wine: [81.5, 183.7], draft: [86.3, 168.3], bottled: [63.6, 198.5], hot: [120.2, 84], soft: [75.9, 170], spirits: [69.4, 78.1], glass: [67.1, 161.1], bottle: [55.7, 202.5] };
