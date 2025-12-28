import { useState } from 'react'

const JourneyPanel = ({ journey, onJourneyChange, journeyPresets, onSaveJourney, onDeleteJourney }) => {
  const [isBuilding, setIsBuilding] = useState(false)
  const [isSequenceOpen, setIsSequenceOpen] = useState(true)
  const [journeyMeta, setJourneyMeta] = useState({
    id: null,
    name: '',
    description: '',
    tags: ''
  })

  const handleRemovePreset = (index) => {
    onJourneyChange(journey.filter((_, i) => i !== index))
  }

  const handleDurationChange = (index, minutes) => {
    const updated = journey.map((item, i) =>
      i === index ? { ...item, duration: minutes * 60 } : item
    )
    onJourneyChange(updated)
  }

  const handleMoveUp = (index) => {
    if (index === 0) return
    const updated = [...journey]
    ;[updated[index - 1], updated[index]] = [updated[index], updated[index - 1]]
    onJourneyChange(updated)
  }

  const handleMoveDown = (index) => {
    if (index === journey.length - 1) return
    const updated = [...journey]
    ;[updated[index], updated[index + 1]] = [updated[index + 1], updated[index]]
    onJourneyChange(updated)
  }

  const handleSave = () => {
    if (!journeyMeta.name) {
      alert('Please enter a name for your journey')
      return
    }
    if (journey.length === 0) {
      alert('Your journey sequence is empty')
      return
    }
    onSaveJourney(journeyMeta)
    setIsBuilding(false)
    onJourneyChange([])
    setJourneyMeta({ id: null, name: '', description: '', tags: '' })
  }

  const handleDelete = () => {
    if (!journeyMeta.id) return
    if (window.confirm('Are you sure you want to delete this journey?')) {
      onDeleteJourney(journeyMeta.id)
      setIsBuilding(false)
      onJourneyChange([])
      setJourneyMeta({ id: null, name: '', description: '', tags: '' })
    }
  }

  const loadJourneyPreset = (preset) => {
    onJourneyChange(preset.steps || [])
    setJourneyMeta({
      id: preset.id || null,
      name: preset.name || '',
      description: preset.description || '',
      tags: Array.isArray(preset.tags) ? preset.tags.join(', ') : ''
    })
    setIsBuilding(true)
  }

  const totalDuration = journey.reduce((sum, item) => sum + item.duration, 0)

  return (
    <div className="space-y-8">
      {/* Top Row: Journey Presets & New Button */}
      <div className="flex flex-wrap gap-4 items-start">
        {journeyPresets.map((preset) => (
          <button
            key={preset.id}
            onClick={() => loadJourneyPreset(preset)}
            className="w-48 p-4 rounded-xl border-2 border-slate-700 bg-slate-800/50 hover:border-yellow-500/50 hover:bg-slate-800 transition-all text-left group"
          >
            <div className="w-full h-2 rounded-full mb-3" style={{ backgroundColor: preset.color || '#eab308' }}></div>
            <div className="font-bold text-white group-hover:text-yellow-500 transition-colors truncate">{preset.name}</div>
            <div className="text-xs text-slate-500 mt-1">{preset.steps.length} steps</div>
          </button>
        ))}
        
        {/* New Journey Button (+) */}
        <button
          onClick={() => {
            onJourneyChange([])
            setJourneyMeta({ id: null, name: '', description: '', tags: '' })
            setIsBuilding(true)
          }}
          className="w-48 h-[108px] rounded-xl border-2 border-dashed border-slate-700 hover:border-yellow-500/50 hover:bg-yellow-500/5 transition-all flex flex-col items-center justify-center gap-2 text-slate-500 hover:text-yellow-500 group"
        >
          <div className="text-3xl font-light group-hover:scale-125 transition-transform">+</div>
          <div className="text-xs font-bold uppercase tracking-widest">New Journey</div>
        </button>
      </div>

      {isBuilding && (
        <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-500">
          {/* Journey Metadata Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-yellow-500/5 p-6 rounded-xl border border-yellow-500/20">
            <div className="space-y-2">
              <label className="text-xs font-bold text-yellow-500/50 uppercase tracking-widest">Journey Name</label>
              <input 
                type="text" 
                value={journeyMeta.name}
                onChange={(e) => setJourneyMeta({...journeyMeta, name: e.target.value})}
                placeholder="Enter journey name..."
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-yellow-500/50 uppercase tracking-widest">Tags</label>
              <input 
                type="text" 
                value={journeyMeta.tags}
                onChange={(e) => setJourneyMeta({...journeyMeta, tags: e.target.value})}
                placeholder="meditation, focus, sleep..."
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all"
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-xs font-bold text-yellow-500/50 uppercase tracking-widest">Description</label>
              <textarea 
                value={journeyMeta.description}
                onChange={(e) => setJourneyMeta({...journeyMeta, description: e.target.value})}
                placeholder="What is this journey for?"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white h-24 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all resize-none"
              />
            </div>
            <div className="md:col-span-2 flex justify-end gap-3">
              {journeyMeta.id && (
                <button 
                  onClick={handleDelete}
                  className="px-8 py-3 text-red-500 hover:text-red-400 font-black uppercase tracking-tighter transition-all transform hover:scale-105 active:scale-95"
                >
                  Delete Journey
                </button>
              )}
              <button 
                onClick={handleSave}
                className="px-12 py-3 bg-yellow-600 hover:bg-yellow-500 text-white font-black uppercase tracking-tighter rounded-lg shadow-lg shadow-yellow-900/20 transition-all transform hover:scale-105 active:scale-95"
              >
                Save Journey
              </button>
            </div>
          </div>

          {/* Collapsible Sequence */}
          <div className="border border-slate-700 rounded-xl overflow-hidden">
            <button 
              onClick={() => setIsSequenceOpen(!isSequenceOpen)}
              className="w-full p-4 bg-slate-800/50 flex items-center justify-between hover:bg-slate-800 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold text-white">Sequence</span>
                <span className="bg-slate-700 text-slate-400 px-2 py-0.5 rounded text-xs font-bold">{journey.length} steps</span>
              </div>
              <svg className={`w-5 h-5 text-slate-500 transition-transform duration-300 ${isSequenceOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {isSequenceOpen && (
              <div className="p-6 bg-slate-900/30 space-y-4">
                {journey.length === 0 ? (
                  <div className="text-center py-12 text-slate-500 border-2 border-dashed border-slate-800 rounded-xl">
                    <p className="font-medium">Your sequence is empty</p>
                    <p className="text-sm mt-1">Select a group below and click on presets to add them here</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {journey.map((item, index) => (
                      <div key={item.id} className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 flex items-center gap-4 group hover:border-yellow-500/30 transition-all">
                        <div className="flex flex-col items-center gap-1 min-w-[40px]">
                          <button onClick={() => handleMoveUp(index)} disabled={index === 0} className="p-1 text-slate-600 hover:text-yellow-500 disabled:opacity-10">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                          </button>
                          <span className="text-xs font-black text-yellow-500 bg-yellow-500/10 w-6 h-6 flex items-center justify-center rounded-full">{index + 1}</span>
                          <button onClick={() => handleMoveDown(index)} disabled={index === journey.length - 1} className="p-1 text-slate-600 hover:text-yellow-500 disabled:opacity-10">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                          </button>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-white group-hover:text-yellow-500 transition-colors truncate">{item.name}</div>
                          <div className="text-xs text-slate-500 font-medium">{item.baseFrequency} Hz • {item.beatFrequency} Hz</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2 bg-slate-900 rounded-lg px-3 py-1.5 border border-slate-700">
                            <input
                              type="number"
                              min="1"
                              max="120"
                              value={Math.floor(item.duration / 60)}
                              onChange={(e) => {
                                const minutes = parseInt(e.target.value)
                                if (!isNaN(minutes) && minutes >= 1 && minutes <= 120) handleDurationChange(index, minutes)
                              }}
                              className="w-12 bg-transparent text-white text-sm font-bold focus:outline-none text-center"
                            />
                            <span className="text-slate-600 text-[10px] font-black uppercase">min</span>
                          </div>
                          <button onClick={() => handleRemovePreset(index)} className="p-2 text-slate-600 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default JourneyPanel
