export interface CatImage {
  id: string;
  url: string;
  width: number;
  height: number;
}

class CatService {
  private readonly API_URL = 'https://api.thecatapi.com/v1/images/search';
  private readonly DEFAULT_LIMIT = 6;
  private readonly API_KEY = import.meta.env.VITE_CAT_API_KEY

  async fetchCats(limit: number = this.DEFAULT_LIMIT): Promise<CatImage[]> {
    try {
      const response = await fetch(`${this.API_URL}?limit=${limit}`, {
        headers: {
          'x-api-key': this.API_KEY
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: CatImage[] = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching cats:', error);
      throw error;
    }
  }
}

export default new CatService();
