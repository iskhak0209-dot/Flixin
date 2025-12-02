import { Movie } from '../types';

interface MovieGridProps {
  title: string;
  movies: Movie[];
  onMovieClick?: (movie: Movie) => void;
}

export default function MovieGrid({ title, movies, onMovieClick }: MovieGridProps) {
  if (movies.length === 0) return null;

  return (
    <div className="mb-[54px]">
      <div className="relative mb-[14px]">
        <div className="absolute left-[-12px] top-[5px] w-[5px] h-[27px] bg-[#db0000]" />
        <h2 className="font-['SF_Pro_Display'] font-bold text-[21px] text-white">
          {title}
        </h2>
      </div>

      <div className="grid grid-cols-8 gap-[14px]">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="group cursor-pointer"
            onClick={() => onMovieClick?.(movie)}
          >
            <div className="bg-[#d9d9d9] h-[214px] rounded-[32px] overflow-hidden mb-[6px] transition-transform group-hover:scale-105">
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-['SF_Pro_Display'] font-bold text-[16px] text-white truncate">
              {movie.title}
            </h3>
            <p className="font-['SF_Pro_Display'] font-medium text-[12px] text-[darkgrey]">
              {movie.year}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}