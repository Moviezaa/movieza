// api/tmdb.js - Server-side API route for TMDB
export default async function handler(req, res) {
  // Allow only GET requests
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Get query parameters
  const { endpoint, query, page = 1 } = req.query;

  // TMDB API configuration
  const TMDB_API_KEY = process.env.TMDB_READ_ACCESS_TOKEN;
  
  if (!TMDB_API_KEY) {
    return res.status(500).json({ error: 'TMDB API key not configured' });
  }

  try {
    // Build the TMDB API URL
    let url = `https://api.themoviedb.org/3/${endpoint}`;
    
    // Add query parameters
    const params = new URLSearchParams({
      api_key: TMDB_API_KEY,
      page: page
    });

    // For search endpoints
    if (endpoint === 'search/movie' || endpoint === 'search/tv') {
      if (!query) {
        return res.status(400).json({ error: 'Query parameter required' });
      }
      params.append('query', query);
    }

    // For discover endpoints (trending, popular)
    if (endpoint === 'trending') {
      url = `https://api.themoviedb.org/3/trending/movie/week`;
      params.delete('api_key');
      params.append('api_key', TMDB_API_KEY);
    }

    if (endpoint === 'popular/tv') {
      url = `https://api.themoviedb.org/3/tv/popular`;
    }

    // Make the request to TMDB
    const response = await fetch(`${url}?${params.toString()}`);
    const data = await response.json();

    // Check for TMDB errors
    if (data.status_code) {
      return res.status(response.status).json({ 
        error: data.status_message || 'TMDB API error' 
      });
    }

    // Return the data
    return res.status(200).json(data);

  } catch (error) {
    console.error('TMDB API Error:', error);
    return res.status(500).json({ 
      error: 'Failed to fetch data from TMDB' 
    });
  }
}
