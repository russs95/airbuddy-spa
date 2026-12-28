// ── Public site language ──────────────────────────────────────────────────────
// Shared by the landing page and build guide, so the EN/ID choice carries over
// when moving between them.
export type SiteLang = 'en' | 'id'

export const useSiteLang = () => useState<SiteLang>('site-lang', () => 'en')
