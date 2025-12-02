import { useState, useEffect } from 'react';
import { Settings } from 'lucide-react';
import Navbar from './components/Navbar';
import GenreSidebar from './components/GenreSidebar';
import HeroSection from './components/HeroSection';
import MovieGrid from './components/MovieGrid';
import AdminPanel from './components/AdminPanel';
import MovieDetail from './components/MovieDetail';
import { Movie } from './types';
import { getMovies, getHeroContent, getMovieById } from './utils/storage';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'film' | 'series'>('home');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [heroMovie, setHeroMovie] = useState<Movie | null>(null);
  const [showAdmin, setShowAdmin] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const loadedMovies = getMovies();
    setMovies(loadedMovies);

    const heroContent = getHeroContent();
    const hero = getMovieById(heroContent.movieId);
    setHeroMovie(hero || loadedMovies[0] || null);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setSelectedGenre('');
  };

  const handleGenreSelect = (genre: string) => {
    setSelectedGenre(genre);
    setSearchQuery('');
  };

  const handleTabChange = (tab: 'home' | 'film' | 'series') => {
    setActiveTab(tab);
    setSelectedGenre('');
    setSearchQuery('');
  };

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const handleBackToHome = () => {
    setSelectedMovie(null);
  };

  const handleAdminUpdate = () => {
    loadData();
  };

  // Filter movies based on active tab, search query, and genre
  const getFilteredMovies = () => {
    let filtered = movies;

    // Filter by tab
    if (activeTab === 'film') {
      filtered = filtered.filter(m => m.type === 'film');
    } else if (activeTab === 'series') {
      filtered = filtered.filter(m => m.type === 'series');
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(m =>
        m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by genre
    if (selectedGenre) {
      filtered = filtered.filter(m =>
        m.genres.some(g => g.toLowerCase() === selectedGenre.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredMovies = getFilteredMovies();

  // Group movies by type for home view
  const filmMovies = movies.filter(m => m.type === 'film');
  const seriesMovies = movies.filter(m => m.type === 'series');

  // If movie detail is shown, render only the detail page
  if (selectedMovie) {
    return (
      <div className="bg-black min-h-screen">
        <MovieDetail movie={selectedMovie} onBack={handleBackToHome} />
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen">
      <Navbar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onSearch={handleSearch}
      />

      <GenreSidebar
        selectedGenre={selectedGenre}
        onGenreSelect={handleGenreSelect}
      />

      {/* Main Content */}
      <div className="ml-[307px] pt-[107px] px-[30px] pb-[50px]">
        {/* Admin Button */}
        <button
          onClick={() => setShowAdmin(true)}
          className="fixed bottom-8 right-8 z-40 bg-[#cb0000] hover:bg-[#a00000] text-white p-4 rounded-full shadow-lg transition-colors"
          title="Admin Panel"
        >
          <Settings className="size-6" />
        </button>

        {/* Hero Section */}
        {heroMovie && activeTab === 'home' && !searchQuery && !selectedGenre && (
          <div className="mb-[54px]">
            <HeroSection movie={heroMovie} onPlayClick={handleMovieClick} />
          </div>
        )}

        {/* Movie Grids */}
        {activeTab === 'home' && !searchQuery && !selectedGenre && (
          <>
            {filmMovies.length > 0 && (
              <MovieGrid title="Film Terbaru" movies={filmMovies.slice(0, 8)} onMovieClick={handleMovieClick} />
            )}
            {seriesMovies.length > 0 && (
              <MovieGrid title="Series Populer" movies={seriesMovies.slice(0, 8)} onMovieClick={handleMovieClick} />
            )}
          </>
        )}

        {/* Filtered Movies */}
        {(activeTab !== 'home' || searchQuery || selectedGenre) && (
          <MovieGrid
            title={
              searchQuery
                ? `Hasil Pencarian: "${searchQuery}"`
                : selectedGenre
                ? `Genre: ${selectedGenre}`
                : activeTab === 'film'
                ? 'Semua Film'
                : 'Semua Series'
            }
            movies={filteredMovies}
            onMovieClick={handleMovieClick}
          />
        )}

        {/* No Results */}
        {filteredMovies.length === 0 && (
          <div className="text-center py-20">
            <p className="text-white text-xl">
              Tidak ada {activeTab === 'film' ? 'film' : activeTab === 'series' ? 'series' : 'konten'} yang ditemukan
            </p>
          </div>
        )}
      </div>

      {/* Admin Panel */}
      {showAdmin && (
        <AdminPanel
          onClose={() => setShowAdmin(false)}
          onUpdate={handleAdminUpdate}
        />
      )}
    </div>
  );
}