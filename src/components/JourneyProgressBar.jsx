const JourneyProgressBar = ({ journey, currentPresetIndex, currentPresetDuration, currentTimerDuration, onExitJourney, isSmall }) => {
  if (!journey || journey.length === 0) return null

  const totalDuration = journey.reduce((sum, item) => sum + item.duration, 0)
  const completedDuration = journey
    .slice(0, currentPresetIndex)
    .reduce((sum, item) => sum + item.duration, 0)
  
  const currentPresetElapsed = Math.max(0, (currentPresetDuration || 0) - (currentTimerDuration || 0))
  const overallProgress = totalDuration > 0 
    ? Math.min(100, ((completedDuration + currentPresetElapsed) / totalDuration) * 100)
    : 0
  
  const safeProgress = isNaN(overallProgress) ? 0 : overallProgress

  if (isSmall) {
    return (
      <div className="flex items-center gap-3 bg-slate-900/50 px-3 py-2 rounded-lg border border-slate-700/50">
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-black text-yellow-500 uppercase leading-none mb-1">Step</span>
          <span className="text-sm font-black text-white leading-none">{currentPresetIndex + 1}/{journey.length}</span>
        </div>
        <div className="w-24 h-1.5 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-yellow-500 to-amber-500 h-full transition-all duration-500"
            style={{ width: `${safeProgress}%` }}
          />
        </div>
        <button
          onClick={onExitJourney}
          className="p-1 hover:bg-red-500/20 text-slate-500 hover:text-red-500 rounded transition-colors"
          title="Exit Journey"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    )
  }

  return (
    <div className="w-full mb-6">
      <div className="bg-slate-800 rounded-lg p-4 border border-slate-700 relative">
        <div className="flex items-center justify-between mb-3">
          <span className="text-slate-300 text-sm font-medium">Journey Progress</span>
          <span className="text-sm text-slate-400">
            {currentPresetIndex + 1} / {journey.length}
          </span>
        </div>
        
        <div className="w-full bg-slate-700 rounded-full h-3 mb-3">
          <div
            className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${overallProgress}%` }}
          />
        </div>

        <div className="flex gap-1">
          {journey.map((item, index) => {
            const segmentWidth = (item.duration / totalDuration) * 100
            const isActive = index === currentPresetIndex
            const isCompleted = index < currentPresetIndex

            return (
              <div
                key={index}
                className={`h-2 rounded transition-all ${
                  isCompleted
                    ? 'bg-blue-500'
                    : isActive
                    ? 'bg-purple-500'
                    : 'bg-slate-600'
                }`}
                style={{ width: `${segmentWidth}%` }}
                title={`${item.name} (${Math.floor(item.duration / 60)} min)`}
              />
            )
          })}
        </div>

        <div className="flex items-center justify-between mt-3">
          {journey[currentPresetIndex] && (
            <div className="text-xs text-slate-400">
              Current: <span className="text-slate-200 font-bold">{journey[currentPresetIndex].name}</span>
            </div>
          )}
          
          <button
            onClick={onExitJourney}
            className="px-3 py-1 bg-red-900/30 hover:bg-red-600 text-red-400 hover:text-white text-[10px] font-black uppercase tracking-widest rounded border border-red-500/30 transition-all"
          >
            Exit Journey
          </button>
        </div>
      </div>
    </div>
  )
}

export default JourneyProgressBar

