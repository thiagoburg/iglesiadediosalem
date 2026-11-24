const LIVE_PLAYLIST_ID = 'UULV74W5rkySXILfxvR9s-I2TQ';
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?playlist_id=${LIVE_PLAYLIST_ID}`;

export async function onRequest() {
  try {
    const response = await fetch(FEED_URL, {
      headers: { Accept: 'application/atom+xml, application/xml, text/xml' },
      cf: { cacheTtl: 300, cacheEverything: true },
    });

    if (!response.ok) throw new Error(`YouTube feed returned ${response.status}`);

    const feed = await response.text();
    const entry = feed.match(/<entry\b[^>]*>([\s\S]*?)<\/entry>/i)?.[1];
    const videoId = entry?.match(/<yt:videoId>([\w-]+)<\/yt:videoId>/i)?.[1];

    if (!videoId || videoId.length !== 11) throw new Error('No public live stream found');

    return Response.json({ videoId }, {
      headers: { 'Cache-Control': 'public, max-age=300, s-maxage=300, stale-while-revalidate=3600' },
    });
  } catch {
    return Response.json({ error: 'Could not load the latest public live stream' }, {
      status: 502,
      headers: { 'Cache-Control': 'public, max-age=60, s-maxage=60' },
    });
  }
}
