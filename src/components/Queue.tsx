import { useMusic } from '../MusicContext';
import { DUMMY_TRACKS } from '../constants';

export default function Queue() {
  const { currentTrackIndex, selectTrack } = useMusic();

  return (
    <div className="panel h-[500px]">
      <div className="panel-title">
        <span>Queue</span>
        <span className="opacity-50">{DUMMY_TRACKS.length} Tracks</span>
      </div>
      <div className="space-y-2">
        {DUMMY_TRACKS.map((track, index) => (
          <div 
            key={track.id}
            onClick={() => selectTrack(index)}
            className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all border ${
              currentTrackIndex === index 
                ? 'bg-neon-cyan/10 border-neon-cyan/20' 
                : 'border-transparent hover:bg-white/5'
            }`}
          >
            <div className={`w-10 h-10 rounded bg-[#1a1a1a] flex items-center justify-center text-[0.8rem] border border-white/10 ${
              currentTrackIndex === index ? 'text-neon-cyan border-neon-cyan/30' : 'text-white/40'
            }`}>
              {(index + 1).toString().padStart(2, '0')}
            </div>
            <div className="flex-1 overflow-hidden">
              <div className={`text-[0.9rem] font-semibold truncate ${currentTrackIndex === index ? 'text-neon-cyan' : 'text-white'}`}>
                {track.title}
              </div>
              <div className="text-[0.75rem] opacity-50 truncate">{track.artist}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
