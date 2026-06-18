export interface Character {
  id: number;
  name: string;
  status: 'Alive' | 'Dead' | 'unknown'; // Tipos literales exactos
  species: string;
  image: string;
  gender: string;
  origin: {
    name: string;
  };
}

export interface ApiResponse {
  info: {
    count: number;
    pages: number;
  };
  results?: Character[];
}