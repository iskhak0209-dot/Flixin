interface GenreSidebarProps {
  selectedGenre: string;
  onGenreSelect: (genre: string) => void;
}

const genres = [
  'Action',
  'Adventure',
  'Animation',
  'Anime',
  'Biography',
  'Comedy',
  'Crime',
  'Documentary',
  'Drama',
  'Drama Cina',
  'Drama Korea',
  'Drama Thai',
  'Drama Jepang',
  'Family',
  'Fantasy',
  'History',
  'Horror',
  'Kids',
  'Music',
  'Mystery',
  'Politics',
  'Reality',
  'Romance',
  'Science Fiction',
  'Sport',
  'Talk',
  'Thriller',
  'TV Movie',
  'War',
  'Western',
];

export default function GenreSidebar({ selectedGenre, onGenreSelect }: GenreSidebarProps) {
  return (
    <div className="fixed left-0 top-[107px] w-[307px] h-[calc(100vh-107px)] overflow-y-auto bg-black pt-9 px-[44px] pb-8">
      <div className="relative">
        <div className="absolute left-[-39px] top-0 w-[5px] h-[27px] bg-[#db0000] mx-[40px] my-[0px]" />
        <h2 className="font-['SF_Pro_Display'] font-bold text-[21px] text-white mb-[43px] mt-[0px] mr-[0px] ml-[20px]">
          Genre
        </h2>
      </div>

      <div className="space-y-[8px]">
        {genres.map((genre) => (
          <button
            key={genre}
            onClick={() => onGenreSelect(genre)}
            className={`w-full h-[41px] rounded-[12px] flex items-center px-[18px] transition-colors ${
              selectedGenre === genre
                ? 'bg-[#cb0000]'
                : 'bg-[#d9d9d9] hover:bg-[#c0c0c0]'
            }`}
          >
            <span
              className={`font-['SF_Pro_Display'] font-bold text-[21px] ${
                selectedGenre === genre ? 'text-white' : 'text-black'
              }`}
            >
              {genre}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
