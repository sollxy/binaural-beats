
const SettingsPanel = ({
  volume,
  setVolume,
  balance,
  setBalance,
  baseFrequency,
  setBaseFrequency,
  beatFrequency,
  setBeatFrequency,
  timerDuration,
  onCustomDuration,
  isPulsedAmplitudeEnabled,
  setIsPulsedAmplitudeEnabled,
  pulseRate,
  setPulseRate,
  pulseDepth,
  setPulseDepth,
}) => {
  return (
    <div className="px-6 pb-6 space-y-6">
      {/* Volume Control */}
      <div>
        <label className="block text-slate-300 mb-2 text-sm font-medium">
          Volume
        </label>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
          <input
            type="number"
            min="0"
            max="100"
            step="1"
            value={Math.round(volume * 100)}
            onChange={(e) => {
              const val = parseFloat(e.target.value)
              if (!isNaN(val) && val >= 0 && val <= 100) {
                setVolume(val / 100)
              }
            }}
            className="w-20 px-3 py-1 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <span className="text-slate-400 text-sm w-8">%</span>
        </div>
      </div>

      {/* Frequency Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-slate-300 mb-2 text-sm font-medium">
            Base Frequency
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="50"
              max="500"
              step="1"
              value={baseFrequency}
              onChange={(e) => setBaseFrequency(parseFloat(e.target.value))}
              className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <input
              type="number"
              min="50"
              max="500"
              step="0.1"
              value={baseFrequency.toFixed(1)}
              onChange={(e) => {
                const val = parseFloat(e.target.value)
                if (!isNaN(val) && val >= 50 && val <= 500) {
                  setBaseFrequency(val)
                }
              }}
              className="w-24 px-3 py-1 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-slate-400 text-sm w-8">Hz</span>
          </div>
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>50 Hz</span>
            <span>500 Hz</span>
          </div>
        </div>

        <div>
          <label className="block text-slate-300 mb-2 text-sm font-medium">
            Beat Frequency
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="0"
              max="30"
              step="0.1"
              value={beatFrequency}
              onChange={(e) => setBeatFrequency(parseFloat(e.target.value))}
              className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
            <input
              type="number"
              min="0"
              max="30"
              step="0.1"
              value={beatFrequency.toFixed(1)}
              onChange={(e) => {
                const val = parseFloat(e.target.value)
                if (!isNaN(val) && val >= 0 && val <= 30) {
                  setBeatFrequency(val)
                }
              }}
              className="w-24 px-3 py-1 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <span className="text-slate-400 text-sm w-8">Hz</span>
          </div>
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>0 Hz</span>
            <span>30 Hz</span>
          </div>
        </div>
      </div>

      {/* Timer & Balance Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Timer Duration Selection */}
        <div>
          <label className="block text-slate-300 mb-3 text-sm font-medium">
            Timer Duration
          </label>
          <div className="flex flex-wrap gap-2 items-center">
            {[5, 10, 15, 30, 60].map((minutes) => (
              <button
                key={minutes}
                onClick={() => onCustomDuration(minutes)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  timerDuration === minutes * 60
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                {minutes} min
              </button>
            ))}
            
            <div className="flex items-center gap-1 ml-2">
              <input
                type="number"
                min="1"
                max="999"
                placeholder="..."
                onChange={(e) => {
                  const val = parseInt(e.target.value)
                  if (!isNaN(val) && val > 0) onCustomDuration(val)
                }}
                className="w-10 bg-transparent text-white text-sm font-medium focus:outline-none text-center appearance-none"
              />
              <span className="text-slate-500 text-sm">min</span>
            </div>
          </div>
        </div>

        {/* Audio Balance Control */}
        <div>
          <label className="block text-slate-300 mb-3 text-sm font-medium">
            Audio Balance
          </label>
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-black text-slate-500 uppercase">L</span>
            <input
              type="range"
              min="-1"
              max="1"
              step="0.01"
              value={balance}
              onChange={(e) => setBalance(parseFloat(e.target.value))}
              className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-yellow-500"
            />
            <span className="text-[10px] font-black text-slate-500 uppercase">R</span>
            <button 
              onClick={() => setBalance(0)}
              className="text-[10px] font-black text-slate-500 hover:text-white uppercase tracking-widest bg-slate-700 px-2 py-1 rounded"
            >
              Center
            </button>
          </div>
        </div>
      </div>

      {/* Pulsed Amplitude Section */}
      <div>
        <div className="flex items-center mb-4">
          <button
            onClick={() => setIsPulsedAmplitudeEnabled(!isPulsedAmplitudeEnabled)}
            className={`appearance-none border-none outline-none px-6 py-2 rounded-lg text-sm font-bold transition-colors duration-200 transform active:scale-95 -ml-6 bg-transparent ${
              isPulsedAmplitudeEnabled
                ? 'text-green-500'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Pulsed Amplitude
          </button>

          {isPulsedAmplitudeEnabled && (
            <div className="relative group ml-2">
              <button className="w-5 h-5 rounded-full border border-slate-500 text-slate-500 flex items-center justify-center text-[10px] font-bold hover:border-blue-400 hover:text-blue-400 transition-colors">
                ?
              </button>
              <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 w-64 p-4 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 text-xs leading-relaxed">
                <div className="text-blue-400 font-bold mb-2 uppercase tracking-wider">Phase-locking Neural Modulation</div>
                <p className="text-slate-300 mb-3">
                  Rapid amplitude modulation allows for beat generation even without headphones.
                </p>
                <div className="space-y-2 pt-2 border-t border-slate-700/50">
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-bold uppercase">Focus Mode</span>
                    <span className="text-slate-300">12 / 14 / 16 Hz</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-bold uppercase">Flow Mode</span>
                    <span className="text-slate-300">4 / 6 / 8 Hz</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {isPulsedAmplitudeEnabled && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-top-2 duration-300">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-slate-300 text-sm font-medium">Pulse Rate</label>
                <span className="text-blue-400 text-sm font-bold">{pulseRate.toFixed(1)} Hz</span>
              </div>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="2"
                  max="20"
                  step="0.1"
                  value={pulseRate}
                  onChange={(e) => setPulseRate(parseFloat(e.target.value))}
                  className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>2 Hz</span>
                <span>20 Hz</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-slate-300 text-sm font-medium">Amplitude Range</label>
                <span className="text-blue-400 text-sm font-bold">{Math.round(pulseDepth * 100)}%</span>
              </div>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="0"
                  max="0.5"
                  step="0.01"
                  value={pulseDepth}
                  onChange={(e) => setPulseDepth(parseFloat(e.target.value))}
                  className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>0%</span>
                <span>50%</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SettingsPanel
