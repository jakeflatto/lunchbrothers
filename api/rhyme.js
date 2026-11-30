const DATAMUSE_URL = 'https://api.datamuse.com/words';
const UPSTREAM_TIMEOUT_MS = 8000;

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders });
}

export async function GET(request) {

  const url = new URL(request.url, 'https://lunchbrothers.vercel.app');
  const word = url.searchParams.get('word')?.trim().toLowerCase();

  if (!word || !/^[a-z]+$/.test(word)) {
    return Response.json(
      { error: 'A valid word is required.' },
      { status: 400, headers: corsHeaders },
    );
  }

  const datamuseUrl = `${DATAMUSE_URL}?max=1000&rel_rhy=${encodeURIComponent(word)}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const response = await fetch(datamuseUrl, { signal: controller.signal });

    if (!response.ok) {
      return Response.json(
        { error: 'Rhyme provider is unavailable.' },
        { status: 502, headers: corsHeaders },
      );
    }

    const entries = await response.json();
    if (!Array.isArray(entries)) {
      return Response.json(
        { error: 'Rhyme provider returned invalid data.' },
        { status: 502, headers: corsHeaders },
      );
    }

    return Response.json(entries
      .filter((entry) => entry && typeof entry.word === 'string')
      .map((entry) => entry.word.toLowerCase())
      .filter(Boolean), { headers: corsHeaders });
  } catch {
    return Response.json(
      { error: 'Rhyme provider is unavailable.' },
      { status: 502, headers: corsHeaders },
    );
  } finally {
    clearTimeout(timeout);
  }
}
