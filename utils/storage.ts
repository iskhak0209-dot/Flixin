import { Movie, HeroContent } from '../types';

const MOVIES_KEY = 'flixin_movies';
const HERO_KEY = 'flixin_hero';

// Initial dummy data
const initialMovies: Movie[] = [
  {
    id: '1',
    title: 'Peaky Blinders',
    year: '2012',
    rating: '8.8',
    genres: ['Action', 'Drama', 'Crime'],
    description: 'Sebuah keluarga gangster yang berbasis di Birmingham, Inggris, menjahit pisau cukur ke dalam puncak topi mereka, dan menaikkan posisi mereka di dunia di awal abad ke-20.',
    posterUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop',
    type: 'series',
  },
  {
    id: '2',
    title: 'Stranger Things',
    year: '2016',
    rating: '8.7',
    genres: ['Drama', 'Fantasy', 'Horror'],
    description: 'Ketika seorang anak laki-laki menghilang, kota kecilnya mengungkap misteri yang melibatkan eksperimen rahasia, kekuatan supernatural yang menakutkan, dan satu gadis aneh.',
    posterUrl: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=400&h=600&fit=crop',
    type: 'series',
  },
  {
    id: '3',
    title: 'Taxi Driver',
    year: '2021',
    rating: '8.2',
    genres: ['Action', 'Drama', 'Thriller'],
    description: 'Sebuah layanan taksi rahasia yang membalas dendam atas nama korban yang tidak bisa melakukannya sendiri.',
    posterUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop',
    type: 'series',
  },
  {
    id: '4',
    title: 'The Dark Knight',
    year: '2008',
    rating: '9.0',
    genres: ['Action', 'Crime', 'Drama'],
    description: 'Ketika ancaman yang dikenal sebagai Joker mendatangkan malapetaka dan kekacauan pada rakyat Gotham, Batman harus menerima salah satu ujian psikologis dan fisik terbesar.',
    posterUrl: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop',
    type: 'film',
  },
  {
    id: '5',
    title: 'Inception',
    year: '2010',
    rating: '8.8',
    genres: ['Action', 'Science Fiction', 'Thriller'],
    description: 'Seorang pencuri yang mencuri rahasia perusahaan melalui penggunaan teknologi berbagi mimpi diberi tugas terbalik menanamkan ide ke dalam pikiran seorang CEO.',
    posterUrl: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop',
    type: 'film',
  },
  {
    id: '6',
    title: 'Breaking Bad',
    year: '2008',
    rating: '9.5',
    genres: ['Crime', 'Drama', 'Thriller'],
    description: 'Seorang guru kimia SMA yang didiagnosis dengan kanker paru-paru yang tidak dapat dioperasi beralih untuk memproduksi dan menjual metamfetamin untuk mengamankan masa depan keluarganya.',
    posterUrl: 'https://images.unsplash.com/photo-1574267432644-f410f8ec3f4e?w=400&h=600&fit=crop',
    type: 'series',
  },
  {
    id: '7',
    title: 'Parasite',
    year: '2019',
    rating: '8.6',
    genres: ['Comedy', 'Drama', 'Thriller'],
    description: 'Keserakahan dan diskriminasi kelas mengancam hubungan baru yang terbentuk antara keluarga kaya Park dan klan miskin Kim.',
    posterUrl: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=400&h=600&fit=crop',
    type: 'film',
  },
  {
    id: '8',
    title: 'The Crown',
    year: '2016',
    rating: '8.6',
    genres: ['Biography', 'Drama', 'History'],
    description: 'Mengikuti kehidupan politik Ratu Elizabeth II dan peristiwa-peristiwa besar yang membentuk paruh kedua abad ke-20.',
    posterUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=600&fit=crop',
    type: 'series',
  },
];

export const getMovies = (): Movie[] => {
  const stored = localStorage.getItem(MOVIES_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  // Initialize with dummy data
  localStorage.setItem(MOVIES_KEY, JSON.stringify(initialMovies));
  return initialMovies;
};

export const saveMovies = (movies: Movie[]): void => {
  localStorage.setItem(MOVIES_KEY, JSON.stringify(movies));
};

export const addMovie = (movie: Movie): void => {
  const movies = getMovies();
  movies.push(movie);
  saveMovies(movies);
};

export const updateMovie = (id: string, updatedMovie: Movie): void => {
  const movies = getMovies();
  const index = movies.findIndex(m => m.id === id);
  if (index !== -1) {
    movies[index] = updatedMovie;
    saveMovies(movies);
  }
};

export const deleteMovie = (id: string): void => {
  const movies = getMovies();
  const filtered = movies.filter(m => m.id !== id);
  saveMovies(filtered);
};

export const getHeroContent = (): HeroContent => {
  const stored = localStorage.getItem(HERO_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  // Default to first movie
  const defaultHero = { movieId: '1' };
  localStorage.setItem(HERO_KEY, JSON.stringify(defaultHero));
  return defaultHero;
};

export const setHeroContent = (heroContent: HeroContent): void => {
  localStorage.setItem(HERO_KEY, JSON.stringify(heroContent));
};

export const getMovieById = (id: string): Movie | undefined => {
  const movies = getMovies();
  return movies.find(m => m.id === id);
};
