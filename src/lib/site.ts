import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export const SITE = {
  name: 'Thọ Nguyễn',
  // Tên hiện trên tab trình duyệt
  title: 'Thọ Nguyễn Life',
  description:
    'Ghi chép của một người vừa nhìn bảng giá vừa tập ngồi yên. Về đầu tư, trading, Đạo Phật và những cuốn sách đọc chậm.',
  // Điền link khi có. Để trống thì nút tương ứng sẽ tự ẩn.
  facebook: '',
  telegram: '',
  tiktok: '',
  email: '',
};

// Thứ tự "từ ồn ào đến tĩnh lặng", giống thiết kế.
export const CATEGORIES = [
  { slug: 'trading', name: 'Trading', blurb: 'Kỷ luật, rủi ro và nỗi sợ sai', icon: 'M2 10L8 3L13 16L19 4L25 15L31 5L37 14L43 6L49 13L55 8L58 10', red: true },
  { slug: 'dau-tu', name: 'Đầu tư', blurb: 'Tiền, thời gian và lãi kép', icon: 'M2 15L12 12L20 13L30 9L40 10L50 6L58 5' },
  { slug: 'suy-nghi-ngan', name: 'Suy nghĩ ngắn', blurb: 'Vài dòng ghi lại trong ngày', icon: 'M2 10C12 2 20 18 30 10S48 2 58 10' },
  { slug: 'ke-sach-hay', name: 'Kệ sách hay', blurb: 'Sách đã đọc và điều còn lại', icon: 'M2 10C16 7 24 13 38 10S52 9 58 10' },
  { slug: 'dao-phat', name: 'Đạo Phật', blurb: 'Thực tập giữa đời thường', icon: 'M2 10H32M44 2.5A7.5 7.5 0 1 0 51 8' },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];

export const category = (slug: string) => CATEGORIES.find((c) => c.slug === slug)!;

export async function getPosts() {
  const all = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(d: Date, withYear = true) {
  const s = `${d.getUTCDate()} tháng ${d.getUTCMonth() + 1}`;
  return withYear ? `${s}, ${d.getUTCFullYear()}` : s;
}

export function readingMinutes(body = '') {
  const words = body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export const postUrl = (p: Post) => `/bai-viet/${p.id}/`;
export const categoryUrl = (slug: string) => `/chuyen-muc/${slug}/`;
