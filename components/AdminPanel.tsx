import { useState, useEffect } from 'react';
import { X, Plus, Trash2, Star } from 'lucide-react';
import { Movie } from '../types';
import { getMovies, addMovie, deleteMovie, updateMovie, getHeroContent, setHeroContent } from '../utils/storage';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from './ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface AdminPanelProps {
  onClose: () => void;
  onUpdate: () => void;
}

export default function AdminPanel({ onClose, onUpdate }: AdminPanelProps) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [heroMovieId, setHeroMovieId] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newMovie, setNewMovie] = useState<Partial<Movie>>({
    title: '',
    year: '',
    rating: '',
    genres: [],
    description: '',
    posterUrl: '',
    type: 'film',
    videoUrl: '',
  });
  const [genreInput, setGenreInput] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const loadedMovies = getMovies();
    setMovies(loadedMovies);
    const heroContent = getHeroContent();
    setHeroMovieId(heroContent.movieId);
  };

  const handleAddMovie = () => {
    if (!newMovie.title || !newMovie.year || !newMovie.posterUrl) {
      alert('Mohon isi setidaknya Judul, Tahun, dan URL Poster');
      return;
    }

    const movie: Movie = {
      id: Date.now().toString(),
      title: newMovie.title || '',
      year: newMovie.year || '',
      rating: newMovie.rating || '0',
      genres: newMovie.genres || [],
      description: newMovie.description || '',
      posterUrl: newMovie.posterUrl || '',
      type: newMovie.type || 'film',
      videoUrl: newMovie.videoUrl || '',
    };

    addMovie(movie);
    setMovies(getMovies());
    setIsAddDialogOpen(false);
    setNewMovie({
      title: '',
      year: '',
      rating: '',
      genres: [],
      description: '',
      posterUrl: '',
      type: 'film',
      videoUrl: '',
    });
    setGenreInput('');
    onUpdate();
  };

  const handleDeleteMovie = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus film/series ini?')) {
      deleteMovie(id);
      setMovies(getMovies());
      onUpdate();
    }
  };

  const handleSetHero = (movieId: string) => {
    setHeroContent({ movieId });
    setHeroMovieId(movieId);
    onUpdate();
  };

  const handleAddGenre = () => {
    if (genreInput.trim() && newMovie.genres) {
      setNewMovie({
        ...newMovie,
        genres: [...newMovie.genres, genreInput.trim()],
      });
      setGenreInput('');
    }
  };

  const handleRemoveGenre = (index: number) => {
    if (newMovie.genres) {
      const updatedGenres = newMovie.genres.filter((_, i) => i !== index);
      setNewMovie({ ...newMovie, genres: updatedGenres });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 overflow-y-auto">
      <div className="min-h-screen p-8">
        <div className="max-w-7xl mx-auto bg-[#1a1a1a] rounded-lg p-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="font-bold text-white text-3xl">Admin Panel - Kelola Konten</h1>
            <button
              onClick={onClose}
              className="p-2 hover:bg-[#2a2a2a] rounded-lg transition-colors"
            >
              <X className="size-6 text-white" />
            </button>
          </div>

          {/* Add Movie Button */}
          <div className="mb-8">
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-[#cb0000] hover:bg-[#a00000]">
                  <Plus className="size-5 mr-2" />
                  Tambah Film/Series
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-[#1a1a1a] text-white max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Tambah Film/Series Baru</DialogTitle>
                  <DialogDescription>Masukkan detail film/series baru di bawah ini.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div>
                    <Label htmlFor="title">Judul *</Label>
                    <Input
                      id="title"
                      value={newMovie.title}
                      onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
                      className="bg-[#2a2a2a] border-[#3a3a3a] text-white"
                      placeholder="Contoh: Peaky Blinders"
                    />
                  </div>

                  <div>
                    <Label htmlFor="year">Tahun *</Label>
                    <Input
                      id="year"
                      value={newMovie.year}
                      onChange={(e) => setNewMovie({ ...newMovie, year: e.target.value })}
                      className="bg-[#2a2a2a] border-[#3a3a3a] text-white"
                      placeholder="Contoh: 2012"
                    />
                  </div>

                  <div>
                    <Label htmlFor="rating">Rating</Label>
                    <Input
                      id="rating"
                      value={newMovie.rating}
                      onChange={(e) => setNewMovie({ ...newMovie, rating: e.target.value })}
                      className="bg-[#2a2a2a] border-[#3a3a3a] text-white"
                      placeholder="Contoh: 8.8"
                    />
                  </div>

                  <div>
                    <Label htmlFor="type">Tipe *</Label>
                    <Select
                      value={newMovie.type}
                      onValueChange={(value: 'film' | 'series') =>
                        setNewMovie({ ...newMovie, type: value })
                      }
                    >
                      <SelectTrigger className="bg-[#2a2a2a] border-[#3a3a3a] text-white">
                        <SelectValue placeholder="Pilih tipe" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#2a2a2a] border-[#3a3a3a] text-white">
                        <SelectItem value="film">Film</SelectItem>
                        <SelectItem value="series">Series</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="genres">Genre</Label>
                    <div className="flex gap-2">
                      <Input
                        id="genres"
                        value={genreInput}
                        onChange={(e) => setGenreInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddGenre())}
                        className="bg-[#2a2a2a] border-[#3a3a3a] text-white"
                        placeholder="Ketik genre dan tekan Enter"
                      />
                      <Button
                        type="button"
                        onClick={handleAddGenre}
                        className="bg-[#cb0000] hover:bg-[#a00000]"
                      >
                        Tambah
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {newMovie.genres?.map((genre, index) => (
                        <span
                          key={index}
                          className="bg-[#2a2a2a] px-3 py-1 rounded-full text-sm flex items-center gap-2"
                        >
                          {genre}
                          <button
                            onClick={() => handleRemoveGenre(index)}
                            className="hover:text-red-500"
                          >
                            <X className="size-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description">Deskripsi</Label>
                    <Textarea
                      id="description"
                      value={newMovie.description}
                      onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
                      className="bg-[#2a2a2a] border-[#3a3a3a] text-white min-h-[100px]"
                      placeholder="Deskripsi film/series"
                    />
                  </div>

                  <div>
                    <Label htmlFor="posterUrl">URL Poster *</Label>
                    <Input
                      id="posterUrl"
                      value={newMovie.posterUrl}
                      onChange={(e) => setNewMovie({ ...newMovie, posterUrl: e.target.value })}
                      className="bg-[#2a2a2a] border-[#3a3a3a] text-white"
                      placeholder="https://example.com/poster.jpg"
                    />
                  </div>

                  <div>
                    <Label htmlFor="videoUrl">URL Video (opsional)</Label>
                    <Input
                      id="videoUrl"
                      value={newMovie.videoUrl}
                      onChange={(e) => setNewMovie({ ...newMovie, videoUrl: e.target.value })}
                      className="bg-[#2a2a2a] border-[#3a3a3a] text-white"
                      placeholder="https://www.youtube.com/embed/VIDEO_ID atau URL video lainnya"
                    />
                    <p className="text-xs text-gray-400 mt-1">
                      Gunakan URL embed YouTube (contoh: https://www.youtube.com/embed/dQw4w9WgXcQ)
                    </p>
                  </div>

                  <Button
                    onClick={handleAddMovie}
                    className="w-full bg-[#cb0000] hover:bg-[#a00000]"
                  >
                    Simpan Film/Series
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Movies List */}
          <div className="space-y-4">
            <h2 className="text-white text-xl font-bold mb-4">Daftar Film & Series</h2>
            <div className="grid grid-cols-1 gap-4">
              {movies.map((movie) => (
                <div
                  key={movie.id}
                  className="bg-[#2a2a2a] rounded-lg p-4 flex items-center gap-4"
                >
                  <img
                    src={movie.posterUrl}
                    alt={movie.title}
                    className="w-20 h-28 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-lg">{movie.title}</h3>
                    <p className="text-gray-400 text-sm">
                      {movie.year} • {movie.type === 'film' ? 'Film' : 'Series'}
                    </p>
                    <p className="text-gray-400 text-sm">Rating: {movie.rating}</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {movie.genres.map((genre, index) => (
                        <span
                          key={index}
                          className="bg-[#3a3a3a] px-2 py-0.5 rounded text-xs text-gray-300"
                        >
                          {genre}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleSetHero(movie.id)}
                      variant={heroMovieId === movie.id ? 'default' : 'outline'}
                      className={
                        heroMovieId === movie.id
                          ? 'bg-[#cb0000] hover:bg-[#a00000]'
                          : 'border-[#3a3a3a] text-white hover:bg-[#3a3a3a]'
                      }
                    >
                      <Star className="size-4 mr-2" />
                      {heroMovieId === movie.id ? 'Hero Aktif' : 'Set Hero'}
                    </Button>
                    <Button
                      onClick={() => handleDeleteMovie(movie.id)}
                      variant="destructive"
                      className="bg-red-600 hover:bg-red-700"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}