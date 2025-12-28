
const ControlBar = ({
  isSettingsOpen,
  setIsSettingsOpen,
  onSaveClick,
  isJourneyMode,
  isPlaying,
  onPlayPause,
  timerComponent,
  journeyComponent,
}) => {
  return (
    <div className="p-6 pb-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsSettingsOpen(!isSettingsOpen)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
              isSettingsOpen ? 'bg-blue-600 text-white' : 'bg-slate-700/50 hover:bg-slate-700 text-slate-300 hover:text-white'
            }`}
          >
            <span>Settings</span>
            <svg
              className={`w-4 h-4 transition-transform duration-200 ${isSettingsOpen ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          <button
            onClick={onSaveClick}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors text-sm font-medium"
            title="Save current settings as preset"
          >
            <span>Save</span>
          </button>
        </div>
        
        <div className="flex items-center gap-6">
          {/* Journey Progress (Small) */}
          {isJourneyMode && journeyComponent}

          {/* Small Timer */}
          {timerComponent}

          {/* Play/Pause Button */}
          <button
            onClick={onPlayPause}
            className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold transition-all duration-300 transform hover:scale-105 ${
              isPlaying
                ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-500/50'
                : isJourneyMode
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-lg shadow-purple-500/50'
                : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg shadow-blue-500/50'
            }`}
          >
            {isPlaying ? '⏸' : '▶'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ControlBar
