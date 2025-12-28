import { useState, useEffect, useMemo } from 'react'
import { useBinauralBeat } from './hooks/useBinauralBeat'
import FrequencyVisualizer from './components/FrequencyVisualizer'
import CountdownTimer from './components/CountdownTimer'
import JourneyProgressBar from './components/JourneyProgressBar'
import JourneyPanel from './components/JourneyPanel'
import ControlBar from './components/ControlBar'
import SettingsPanel from './components/SettingsPanel'
import PresetManager from './components/PresetManager'
import SavePresetModal from './components/SavePresetModal'
import { presetGroups as initialPresetGroups, journeyPresets as initialJourneyPresets } from './data/presets'

function App() {
  const {
    isPlaying,
    baseFrequency,
    beatFrequency,
    volume,
    balance,
    setBaseFrequency,
    setBeatFrequency,
    setVolume,
    setBalance,
    togglePlayPause,
    stopOscillators,
    isPulsedAmplitudeEnabled,
    setIsPulsedAmplitudeEnabled,
    pulseRate,
    setPulseRate,
    pulseDepth,
    setPulseDepth,
  } = useBinauralBeat()

  const [customPresets, setCustomPresets] = useState(() => {
    try {
      const saved = localStorage.getItem('binaural-custom-presets')
      return saved ? JSON.parse(saved) : {}
    } catch (e) {
      console.warn('LocalStorage access denied or corrupted:', e)
      return {}
    }
  })

  const [selectedGroupId, setSelectedGroupId] = useState(null)
  const [selectedPresetId, setSelectedPresetId] = useState(null)
  const [timerDuration, setTimerDuration] = useState(300)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('presets') // 'presets' or 'journey'
  const [journey, setJourney] = useState([])
  const [currentJourneyIndex, setCurrentJourneyIndex] = useState(0)
  const [isJourneyMode, setIsJourneyMode] = useState(false)
  const [customJourneys, setCustomJourneys] = useState(() => {
    try {
      const saved = localStorage.getItem('binaural-custom-journeys')
      return saved ? JSON.parse(saved) : initialJourneyPresets
    } catch (e) {
      console.warn('LocalStorage access denied or corrupted:', e)
      return initialJourneyPresets
    }
  })

  // Merge custom presets into groups
  const presetGroups = useMemo(() => {
    return initialPresetGroups.map(group => ({
      ...group,
      presets: [...group.presets, ...(customPresets[group.id] || [])]
    }))
  }, [customPresets])

  useEffect(() => {
    try {
      localStorage.setItem('binaural-custom-presets', JSON.stringify(customPresets))
    } catch (e) {
      console.warn('Failed to save presets to LocalStorage:', e)
    }
  }, [customPresets])

  useEffect(() => {
    try {
      localStorage.setItem('binaural-custom-journeys', JSON.stringify(customJourneys))
    } catch (e) {
      console.warn('Failed to save journeys to LocalStorage:', e)
    }
  }, [customJourneys])

  const handleSavePreset = (groupId, newPreset) => {
    setCustomPresets(prev => ({
      ...prev,
      [groupId]: [...(prev[groupId] || []), newPreset]
    }))
  }

  const handleDeletePreset = (groupId, presetId) => {
    if (!groupId || !presetId) return
    if (window.confirm('Are you sure you want to delete this preset?')) {
      setCustomPresets(prev => ({
        ...prev,
        [groupId]: (prev[groupId] || []).filter(p => p.id !== presetId)
      }))
      setSelectedPresetId(null)
    }
  }

  const handleGroupSelect = (groupId) => {
    setSelectedGroupId(selectedGroupId === groupId ? null : groupId)
    setSelectedPresetId(null)
  }

  const handlePresetSelect = (preset) => {
    // Normal preset selection (immediate play)
    setIsJourneyMode(false)
    setCurrentJourneyIndex(0)
    setBaseFrequency(preset.baseFrequency)
    setBeatFrequency(preset.beatFrequency)
    setSelectedPresetId(preset.id)
    if (preset.duration) setTimerDuration(preset.duration)
    
    // Also add to journey sequence
    const newItem = {
      ...preset,
      id: `${preset.id}-${Date.now()}`,
      duration: preset.duration || 300,
    }
    setJourney(prev => [...prev, newItem])
  }

  const handleSaveJourney = (newJourneyMeta) => {
    const newJourney = {
      id: newJourneyMeta.id || `custom-${Date.now()}`,
      name: newJourneyMeta.name || 'Untitled Journey',
      description: newJourneyMeta.description,
      tags: newJourneyMeta.tags ? newJourneyMeta.tags.split(',').map(t => t.trim()) : [],
      color: '#eab308',
      steps: [...journey]
    }
    
    setCustomJourneys(prev => {
      const exists = prev.find(j => j.id === newJourney.id)
      if (exists) {
        return prev.map(j => j.id === newJourney.id ? newJourney : j)
      }
      return [newJourney, ...prev]
    })
  }

  const handleDeleteJourney = (journeyId) => {
    if (!journeyId) return
    setCustomJourneys(prev => prev.filter(j => j.id !== journeyId))
  }

  const loadJourneyPreset = (preset, index) => {
    setBaseFrequency(preset.baseFrequency)
    setBeatFrequency(preset.beatFrequency)
    setTimerDuration(preset.duration)
    setCurrentJourneyIndex(index)
  }

  const handleTimerComplete = () => {
    if (isJourneyMode && journey.length > 0) {
      const nextIndex = currentJourneyIndex + 1
      if (nextIndex < journey.length) {
        loadJourneyPreset(journey[nextIndex], nextIndex)
      } else {
        stopOscillators()
        setIsJourneyMode(false)
        setCurrentJourneyIndex(0)
        setSelectedPresetId(null)
      }
    } else {
      stopOscillators()
      setSelectedPresetId(null)
    }
  }

  const handleStartJourney = () => {
    if (journey.length === 0) {
      setActiveTab('journey')
      return
    }
    setIsJourneyMode(true)
    setCurrentJourneyIndex(0)
    loadJourneyPreset(journey[0], 0)
    togglePlayPause()
  }

  const handlePlayPause = () => {
    if (!isPlaying && journey.length > 0 && activeTab === 'journey' && !isJourneyMode) {
      handleStartJourney()
    } else {
      togglePlayPause()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <FrequencyVisualizer baseFrequency={baseFrequency} beatFrequency={beatFrequency} isPlaying={isPlaying} />

        <div className="bg-slate-800/70 rounded-xl mb-6 border border-slate-700 shadow-xl" style={{ backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)' }}>
          <ControlBar
            isSettingsOpen={isSettingsOpen}
            setIsSettingsOpen={setIsSettingsOpen}
            onSaveClick={() => setIsSaveModalOpen(true)}
            isJourneyMode={isJourneyMode}
            isPlaying={isPlaying}
            onPlayPause={handlePlayPause}
            timerComponent={
              <CountdownTimer
                duration={timerDuration}
                isPlaying={isPlaying}
                onComplete={handleTimerComplete}
                isSmall={true}
              />
            }
            journeyComponent={
              <JourneyProgressBar
                journey={journey}
                currentPresetIndex={currentJourneyIndex}
                currentPresetDuration={journey[currentJourneyIndex]?.duration}
                currentTimerDuration={timerDuration}
                onExitJourney={() => { stopOscillators(); setIsJourneyMode(false); setCurrentJourneyIndex(0); }}
                isSmall={true}
              />
            }
          />

          {isSettingsOpen && (
            <SettingsPanel
              volume={volume}
              setVolume={setVolume}
              balance={balance}
              setBalance={setBalance}
              baseFrequency={baseFrequency}
              setBaseFrequency={setBaseFrequency}
              beatFrequency={beatFrequency}
              setBeatFrequency={setBeatFrequency}
              timerDuration={timerDuration}
              onCustomDuration={(mins) => setTimerDuration(mins * 60)}
              isPulsedAmplitudeEnabled={isPulsedAmplitudeEnabled}
              setIsPulsedAmplitudeEnabled={setIsPulsedAmplitudeEnabled}
              pulseRate={pulseRate}
              setPulseRate={setPulseRate}
              pulseDepth={pulseDepth}
              setPulseDepth={setPulseDepth}
            />
          )}
        </div>

        <PresetManager
          presetGroups={presetGroups}
          selectedGroupId={selectedGroupId}
          selectedPresetId={selectedPresetId}
          onGroupSelect={handleGroupSelect}
          onPresetSelect={handlePresetSelect}
          onDeletePreset={handleDeletePreset}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          journey={journey}
          onJourneyChange={setJourney}
          journeyPresets={customJourneys}
          onSaveJourney={handleSaveJourney}
          onDeleteJourney={handleDeleteJourney}
          onStartJourney={handleStartJourney}
        />

        {isSaveModalOpen && (
          <SavePresetModal
            currentSettings={{ baseFrequency, beatFrequency, duration: timerDuration }}
            presetGroups={presetGroups}
            onSave={handleSavePreset}
            onClose={() => setIsSaveModalOpen(false)}
          />
        )}

        <div className="mt-8 text-center text-slate-500 text-sm">
          <p>Use headphones for best experience • Binaural beats work by playing different frequencies in each ear</p>
        </div>
      </div>
    </div>
  )
}

export default App
