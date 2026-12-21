import { Banner } from './product.model';

// off = switched off, scheduled = waits for its start, live = on the home page now, ended = past its end
export type BannerState = 'off' | 'scheduled' | 'live' | 'ended';

// A banner in the admin list (GET /admin/banners)
export interface AdminBanner extends Banner {
  sort_order: number;
  is_active: boolean;
  starts_at: string | null; // ISO time in UTC (null = no start limit)
  ends_at: string | null; // null = no end
  state: BannerState;
}

export interface AdminBannerList {
  data: AdminBanner[];
  meta: { max_active: number; active_count: number };
}

// What the form sends. Dates are the text of the datetime-local input, in Phnom Penh time
// (e.g. "2026-12-20T09:00"); the server turns them into UTC. '' clears a field.
export interface BannerInput {
  title: string;
  title_km: string;
  subtitle: string;
  subtitle_km: string;
  button_text: string;
  button_text_km: string;
  link_url: string;
  starts_at: string;
  ends_at: string;
  is_active: boolean;
}
