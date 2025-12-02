import { Play, Info } from 'lucide-react';
import { Movie } from '../types';
import svgPaths from '../imports/svg-6s2vyyohrp';

interface HeroSectionProps {
  movie: Movie;
  onPlayClick?: (movie: Movie) => void;
}

export default function HeroSection({ movie, onPlayClick }: HeroSectionProps) {
  return (
    <div className="relative w-full h-[368px] bg-[#d9d9d9] rounded-[32px] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, transparent 100%), url(${movie.posterUrl})`,
        }}
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-[30px]">
        {/* Title */}
        <h1 className="font-['SF_Pro_Display'] font-bold text-[57px] text-black leading-none mb-[16px]">
          {movie.title}
        </h1>

        {/* Metadata */}
        <div className="flex items-center gap-[10px] mb-[20px]">
          {/* Year */}
          <p className="font-['SF_Pro_Display'] font-bold text-[16px] text-black">
            {movie.year}
          </p>

          {/* Genres with dots */}
          {movie.genres.map((genre, index) => (
            <div key={index} className="flex items-center gap-[10px]">
              <div className="size-[5px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
                  <circle cx="2.5" cy="2.5" fill="#797979" r="2.5" />
                </svg>
              </div>
              <p className="font-['SF_Pro_Display'] font-medium text-[16px] text-[#797979]">
                {genre}
              </p>
            </div>
          ))}
        </div>

        {/* Rating */}
        <p className="font-['SF_Pro_Display'] font-bold text-[21px] text-white mb-[12px]">
          ⭐ {movie.rating}/10
        </p>

        {/* Description */}
        <p className="font-['SF_Pro_Display'] font-medium text-[16px] text-white max-w-[600px] mb-[24px] line-clamp-3">
          {movie.description}
        </p>

        {/* Buttons */}
        <div className="flex gap-[11px]">
          <button
            className="flex items-center gap-2 bg-[#cb0000] hover:bg-[#a00000] transition-colors h-[41.621px] px-[50px] rounded-[42px]"
            onClick={() => onPlayClick?.(movie)}
          >
            <div className="w-[15px] h-[16px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 16">
                <path d={svgPaths.p11e85ec0} fill="white" />
              </svg>
            </div>
            <span className="font-['SF_Pro_Display'] font-bold text-[16px] text-white">
              Mainkan
            </span>
          </button>

          <button className="flex items-center gap-2 bg-black hover:bg-[#1a1a1a] transition-colors h-[41.621px] px-[50px] rounded-[42px]">
            <div className="w-[16px] h-[16px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                <path d={svgPaths.pc635a80} fill="white" />
              </svg>
            </div>
            <span className="font-['SF_Pro_Display'] font-bold text-[16px] text-white">
              Info
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}