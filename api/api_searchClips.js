// api/searchClips.js - Backend Vercel pour Pexels Proxy

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { keywords, token } = req.body;

    // Vérification du token simple
    const VALID_TOKEN = process.env.PEXELS_TOKEN || 'your_token_here';
    if (token !== VALID_TOKEN) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    const PEXELS_API_KEY = process.env.PEXELS_API_KEY;
    if (!PEXELS_API_KEY) {
      return res.status(500).json({ error: 'Pexels API key not configured on server' });
    }

    if (!keywords || !Array.isArray(keywords) || keywords.length === 0) {
      return res.status(400).json({ error: 'Keywords required' });
    }

    const allClips = [];

    // Rechercher avec chaque keyword
    for (const keyword of keywords) {
      try {
        const searchUrl = `https://api.pexels.com/videos/search?query=${encodeURIComponent(keyword)}&per_page=5&orientation=landscape`;
        
        const response = await fetch(searchUrl, {
          method: 'GET',
          headers: {
            'Authorization': PEXELS_API_KEY,
            'Accept': 'application/json'
          }
        });

        if (!response.ok) {
          console.error(`Error searching for "${keyword}":`, response.statusText);
          continue;
        }

        const data = await response.json();
        if (data.videos && data.videos.length > 0) {
          allClips.push(...data.videos);
        }
      } catch (error) {
        console.error(`Error with keyword "${keyword}":`, error.message);
        continue;
      }
    }

    if (allClips.length === 0) {
      return res.status(404).json({ 
        error: 'No clips found',
        message: 'Try different keywords or check your Pexels API key'
      });
    }

    // Dédupliquer
    const uniqueClips = Array.from(
      new Map(allClips.map(clip => [clip.id, clip])).values()
    ).slice(0, 12);

    return res.status(200).json({
      success: true,
      clips: uniqueClips,
      total: uniqueClips.length
    });

  } catch (error) {
    console.error('Server error:', error);
    return res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
}
