// Centralized API endpoints and keys. If you want to enable an API that requires a key
// add it here. Leave keys as empty strings to disable that widget (it will show a helpful message).

export const OPEN_METEO_BASE = 'https://api.open-meteo.com/v1/forecast';
export const COINGECKO_MARKETS = 'https://api.coingecko.com/api/v3/coins/markets';
export const ITUNES_SEARCH = 'https://itunes.apple.com/search';
export const PICSUM_LIST = 'https://picsum.photos/v2/list';

export const QUOTE_RANDOM_URL = "https://api.api-ninjas.com/v1/quotes";
export const QUOTE_API_KEY = "N908s36wSfp1SaBz7K2qcg==J1XhNWhhKYCoIRXy";


// News (optional - add your NewsAPI.org key to enable)
export const NEWS_API_KEY = '8c678314a2044ef18263e7082533d016';
export const NEWSAPI_TOPHEADLINES = (country = 'us') =>
  `https://newsapi.org/v2/top-headlines?country=${country}&apiKey=${NEWS_API_KEY}`;

// Notes:
// - Open-Meteo, CoinGecko, Picsum, iTunes search and Quotable are free and work without API keys.
// - News requires a key (NewsAPI.org). If you add the key above, the news card will fetch top headlines.
