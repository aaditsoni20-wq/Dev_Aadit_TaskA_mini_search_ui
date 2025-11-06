export type SearchResult = {
  id: string;
  title: string;
  snippet: string;
  score: number;
};

export type ApiResponse = {
  results: SearchResult[];
  message?: string;
  sources?: string[];
  summary?: string;
};
