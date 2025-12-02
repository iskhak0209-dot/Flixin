import { ArrowLeft, Play, Star } from 'lucide-react';
import { Movie } from '../types';

interface MovieDetailProps {
  movie: Movie;
  onBack: () => void;
}

export default function MovieDetail({ movie, onBack }: MovieDetailProps) {
  return (
    <div className="min-h-screen bg-black">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="fixed top-8 left-8 z-50 flex items-center gap-2 bg-black/80 hover:bg-black/90 backdrop-blur-sm text-white px-6 py-3 rounded-full transition-all"
      >
        <ArrowLeft className="size-5" />
        <span className="font-['SF_Pro_Display'] font-bold">Kembali</span>
      </button>

      {/* Video Player Section */}
      <div className="relative w-full h-[600px] bg-black">
        {movie.videoUrl ? (
          <iframe
            src={movie.videoUrl}
            className="w-full h-full"
            allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            title={movie.title}
          />
        ) : (
          <div className="relative w-full h-full flex items-center justify-center">
            <img
              src={movie.posterUrl}
              alt={movie.title}
              className="w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60">
              <div className="bg-[#cb0000] rounded-full p-8 mb-4">
                <Play className="size-16 text-white" fill="white" />
              </div>
              <p className="text-white text-xl">Video belum tersedia</p>
              <p className="text-gray-400 text-sm mt-2">Tambahkan URL video melalui Admin Panel</p>
            </div>
          </div>
        )}
      </div>

      {/* Movie Information Section */}
      <div className="max-w-7xl mx-auto px-[30px] py-[50px]">
        <div className="grid grid-cols-3 gap-[40px]">
          {/* Left: Poster */}
          <div className="col-span-1">
            <div className="bg-[#d9d9d9] rounded-[32px] overflow-hidden sticky top-8">
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Right: Details */}
          <div className="col-span-2">
            {/* Title */}
            <h1 className="font-['SF_Pro_Display'] font-bold text-[48px] text-white leading-tight mb-4">
              {movie.title}
            </h1>

            {/* Metadata */}
            <div className="flex items-center gap-4 mb-6">
              <span className="font-['SF_Pro_Display'] font-bold text-[18px] text-white">
                {movie.year}
              </span>
              <span className="text-gray-500">•</span>
              <span className="font-['SF_Pro_Display'] font-medium text-[18px] text-gray-400">
                {movie.type === 'film' ? 'Film' : 'Series'}
              </span>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <Star className="size-6 text-yellow-500" fill="#eab308" />
              <span className="font-['SF_Pro_Display'] font-bold text-[24px] text-white">
                {movie.rating}/10
              </span>
            </div>

            {/* Genres */}
            <div className="mb-8">
              <h3 className="font-['SF_Pro_Display'] font-bold text-[18px] text-white mb-3">
                Genre
              </h3>
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((genre, index) => (
                  <span
                    key={index}
                    className="bg-[#2a2a2a] px-4 py-2 rounded-full font-['SF_Pro_Display'] font-medium text-[14px] text-white"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="font-['SF_Pro_Display'] font-bold text-[18px] text-white mb-3">
                Sinopsis
              </h3>
              <p className="font-['SF_Pro_Display'] font-medium text-[16px] text-gray-300 leading-relaxed">
                {movie.description || 'Deskripsi belum tersedia.'}
              </p>
            </div>

            {/* Play Button */}
            {movie.videoUrl && (
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="flex items-center gap-3 bg-[#cb0000] hover:bg-[#a00000] transition-colors px-8 py-4 rounded-full"
              >
                <Play className="size-6 text-white" fill="white" />
                <span className="font-['SF_Pro_Display'] font-bold text-[18px] text-white">
                  Putar Sekarang
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
