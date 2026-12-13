import { NextResponse } from 'next/server';

export const runtime = 'edge';

function buildCandidateImageUrls(rawUrl: string): string[] {
  const candidates = [rawUrl];
  if (/^https?:\/\/img\d+\.doubanio\.com\//i.test(rawUrl)) {
    const hosts = [
      'img1.doubanio.com',
      'img2.doubanio.com',
      'img3.doubanio.com',
      'img9.doubanio.com',
    ];
    for (const host of hosts) {
      const alt = rawUrl.replace(/^https?:\/\/img\d+\.doubanio\.com/i, `https://${host}`);
      if (!candidates.includes(alt)) {
        candidates.push(alt);
      }
    }
  }
  return candidates;
}

// 图片代理接口（支持豆瓣防盗链与多 CDN 节点自动回退）
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const imageUrl = searchParams.get('url');

  if (!imageUrl || !/^https?:\/\//i.test(imageUrl)) {
    return NextResponse.json({ error: 'Invalid image URL' }, { status: 400 });
  }

  const candidates = buildCandidateImageUrls(imageUrl);
  let lastStatus = 502;
  let lastStatusText = 'Upstream fetch failed';

  for (const targetUrl of candidates) {
    try {
      const isDouban = /doubanio\.com/i.test(targetUrl);
      const imageResponse = await fetch(targetUrl, {
        headers: {
          ...(isDouban ? { Referer: 'https://movie.douban.com/' } : {}),
          Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        },
      });

      if (!imageResponse.ok || !imageResponse.body) {
        lastStatus = imageResponse.status || 502;
        lastStatusText = imageResponse.statusText || 'Error';
        continue;
      }

      const contentType = imageResponse.headers.get('content-type') || 'image/jpeg';
      const headers = new Headers();
      headers.set('Content-Type', contentType);
      headers.set('Cache-Control', 'public, max-age=15720000, s-maxage=15720000');
      headers.set('CDN-Cache-Control', 'public, s-maxage=15720000');
      headers.set('Vercel-CDN-Cache-Control', 'public, s-maxage=15720000');

      return new Response(imageResponse.body, {
        status: 200,
        headers,
      });
    } catch {
      lastStatus = 502;
    }
  }

  return NextResponse.json({ error: lastStatusText }, { status: lastStatus });
}
