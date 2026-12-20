export type Lang = 'en' | 'nl' | 'fr' | 'es';
export const LANGUAGES: { code: Lang; name: string; own: string; locale: string; also?: string[]; money: string; og: string; root: string }[];
export function inLang(field: string, code: Lang): string;
export function parsePrice(raw: unknown): { size: string; amount: number }[] | null;
export function parseAllergens(raw: unknown): string[];
