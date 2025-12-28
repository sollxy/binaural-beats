import { getGroupColorClasses, getPresetColorClasses } from '../utils/theme'
import JourneyPanel from './JourneyPanel'

const PresetManager = ({
  presetGroups,
  selectedGroupId,
  selectedPresetId,
  onGroupSelect,
  onPresetSelect,
  onDeletePreset,
  activeTab,
  setActiveTab,
  journey,
  onJourneyChange,
  journeyPresets,
  onSaveJourney,
  onDeleteJourney,
  onStartJourney,
}) => {
  const selectedGroup = selectedGroupId ? presetGroups.find(g => g.id === selectedGroupId) : null
  
  const isPresets = activeTab === 'presets'
  const borderColor = isPresets ? 'border-red-500/50' : 'border-yellow-500/50'

  return (
    <div className={`bg-slate-800/70 rounded-xl border-2 transition-all duration-500 shadow-xl ${borderColor}`} style={{ backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)' }}>
      <div className="p-6 border-b border-slate-700 flex gap-8 items-center">
        <button 
          onClick={() => setActiveTab('presets')}
          className={`text-3xl font-black uppercase tracking-tighter transition-all duration-300 ${activeTab === 'presets' ? 'text-red-500 scale-105' : 'text-slate-600 hover:text-slate-400'}`}
        >
          Presets
        </button>
        <button 
          onClick={() => setActiveTab('journey')}
          className={`text-3xl font-black uppercase tracking-tighter transition-all duration-300 flex items-center gap-3 ${activeTab === 'journey' ? 'text-yellow-500 scale-105' : 'text-slate-600 hover:text-slate-400'}`}
        >
          Journey
        </button>
      </div>

      <div className="p-6">
        {activeTab === 'presets' ? (
          <>
            {/* Group Selection */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-3 mb-6">
              {presetGroups.map((group) => (
                <button
                  key={group.id}
                  onClick={() => onGroupSelect(group.id)}
                  className={`p-3 rounded-lg border-2 transition-all duration-300 text-left ${getGroupColorClasses(group, selectedGroupId === group.id)}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-base font-bold text-white">{group.name}</h3>
                    {selectedGroupId === group.id && (
                      <span className="text-green-400">✓</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400">{group.description}</p>
                  {group.presets.length > 0 && (
                    <div className="text-xs text-slate-500 mt-1">
                      {group.presets.length} preset{group.presets.length !== 1 ? 's' : ''}
                    </div>
                  )}
                </button>
              ))}
            </div>

            {/* Presets within Selected Group */}
            {selectedGroup && selectedGroup.presets.length > 0 && (
              <div className="mt-6 pt-6 border-t border-slate-700">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {selectedGroup.presets.map((preset) => {
                    const isSelected = selectedPresetId === preset.id
                    const isCustom = preset.id.startsWith('custom-')
                    
                    return (
                      <div
                        key={preset.id}
                        onClick={() => onPresetSelect(preset)}
                        className={`relative p-4 rounded-lg border-2 transition-all duration-300 text-left cursor-pointer ${getPresetColorClasses(selectedGroup, isSelected)}`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-base font-bold text-white">{preset.name}</h4>
                          {isSelected && (
                            <span className="text-green-400">✓</span>
                          )}
                        </div>
                        <p className="text-sm text-slate-400 mb-3">{preset.description}</p>
                        <div className="text-xs text-slate-500 space-y-1 mb-2">
                          <div>Base: {preset.baseFrequency} Hz</div>
                          <div>Beat: {preset.beatFrequency} Hz</div>
                          {preset.duration && (
                            <div>Duration: {Math.floor(preset.duration / 60)} min</div>
                          )}
                        </div>
                        
                        {isSelected && isCustom && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              onDeletePreset(selectedGroupId, preset.id)
                            }}
                            className="absolute bottom-2 right-2 p-2 text-slate-500 hover:text-red-500 transition-colors"
                            title="Delete Preset"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {!selectedGroup && (
              <div className="py-4"></div>
            )}
          </>
        ) : (
          <div className="space-y-8">
            <JourneyPanel
              journey={journey}
              onJourneyChange={onJourneyChange}
              journeyPresets={journeyPresets}
              onSaveJourney={onSaveJourney}
              onDeleteJourney={onDeleteJourney}
              onStartJourney={onStartJourney}
            />
            
            {/* Expanded Presets at bottom of Journey tab */}
            <div className="mt-12 pt-8 border-t border-slate-700">
              <h3 className="text-xl font-black uppercase tracking-widest text-slate-500 mb-6">Add to Sequence</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-3 mb-8">
                {presetGroups.map((group) => (
                  <button
                    key={group.id}
                    onClick={() => onGroupSelect(group.id)}
                    className={`p-3 rounded-lg border-2 transition-all duration-300 text-left ${getGroupColorClasses(group, selectedGroupId === group.id)}`}
                  >
                    <h3 className="text-sm font-bold text-white">{group.name}</h3>
                  </button>
                ))}
              </div>

              {selectedGroup && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  {selectedGroup.presets.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => onPresetSelect(preset)}
                      className={`p-4 rounded-lg border-2 transition-all duration-300 text-left ${getPresetColorClasses(selectedGroup, selectedPresetId === preset.id)}`}
                    >
                      <div className="font-bold text-white text-sm">{preset.name}</div>
                      <div className="text-[10px] text-slate-500 mt-1 uppercase font-black">{preset.baseFrequency}Hz / {preset.beatFrequency}Hz</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PresetManager
