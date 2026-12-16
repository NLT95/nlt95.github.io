import { category, formatDate, getPosts, postUrl } from '../lib/site';
export async function GET() {
  const posts = await getPosts();
  const data = posts.map((p) => ({
    t: p.data.title,
    d: `${p.data.description} ${(p.body ?? '').replace(/[#>*_`\[\]()-]/g, ' ').slice(0, 3000)}`,
    c: category(p.data.category).name,
    u: postUrl(p),
    date: formatDate(p.data.date),
  }));
  return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } });
}
