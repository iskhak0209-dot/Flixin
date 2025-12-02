import { Home, Film, Tv } from 'lucide-react';
import { useState } from 'react';
import svgPaths from '../imports/svg-6s2vyyohrp';

interface NavbarProps {
  activeTab: 'home' | 'film' | 'series';
  onTabChange: (tab: 'home' | 'film' | 'series') => void;
  onSearch: (query: string) => void;
}

export default function Navbar({ activeTab, onTabChange, onSearch }: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    onSearch(searchQuery);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 backdrop-blur-[15px] bg-[rgba(0,0,0,0.18)] border-b border-[rgba(0,0,0,0.35)] shadow-[0px_4px_60px_0px_rgba(255,255,255,0.38)]">
      <div className="h-[107px] flex items-center justify-between px-8 max-w-[1920px] mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-12">
          <div className="w-[103.105px] h-[39.2px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 104 40">
              <g>
                <path d={svgPaths.p19c49600} fill="#CB0000" />
                <path d={svgPaths.p10bd5100} fill="#CB0000" />
                <path d={svgPaths.p370a3200} fill="#CB0000" />
                <path d={svgPaths.p1a5b8800} fill="#CB0000" />
                <path d={svgPaths.p26595400} fill="#CB0000" />
                <path d={svgPaths.p3c123700} fill="#CB0000" />
              </g>
            </svg>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => onTabChange('home')}
              className={`flex items-center gap-2 px-8 h-[41px] rounded-[12px] transition-colors ${
                activeTab === 'home'
                  ? 'bg-[#cb0000] text-white'
                  : 'bg-[#d9d9d9] text-black hover:bg-[#c0c0c0]'
              }`}
            >
              <Home className="size-5" />
              <span className="font-['SF_Pro_Display'] font-bold text-[21px]">Home</span>
            </button>

            <button
              onClick={() => onTabChange('film')}
              className={`flex items-center gap-2 px-8 h-[41px] rounded-[12px] transition-colors ${
                activeTab === 'film'
                  ? 'bg-[#cb0000] text-white'
                  : 'bg-[#d9d9d9] text-black hover:bg-[#c0c0c0]'
              }`}
            >
              <Film className="size-5" />
              <span className="font-['SF_Pro_Display'] font-bold text-[21px]">Film</span>
            </button>

            <button
              onClick={() => onTabChange('series')}
              className={`flex items-center gap-2 px-8 h-[41px] rounded-[12px] transition-colors ${
                activeTab === 'series'
                  ? 'bg-[#cb0000] text-white'
                  : 'bg-[#d9d9d9] text-black hover:bg-[#c0c0c0]'
              }`}
            >
              <Tv className="size-5" />
              <span className="font-['SF_Pro_Display'] font-bold text-[21px]">Series</span>
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex items-center bg-[#cfcfcf] rounded-[20px] h-[40px] w-[324px] px-4">
          <input
            type="text"
            placeholder="Cari di Flixin"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 bg-transparent outline-none font-['SF_UI_Display'] font-semibold text-[16px] text-black placeholder:text-[rgba(0,0,0,0.5)]"
          />
          <button
            onClick={handleSearch}
            className="font-['SF_UI_Display'] font-semibold text-[16px] text-black ml-2"
          >
            Cari
          </button>
        </div>
      </div>
    </div>
  );
}
