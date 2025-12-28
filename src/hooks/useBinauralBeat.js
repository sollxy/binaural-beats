import { useState, useEffect, useRef, useCallback } from 'react'

export const useBinauralBeat = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [baseFrequency, setBaseFrequency] = useState(100)
  const [beatFrequency, setBeatFrequency] = useState(4.5)
  const [volume, setVolume] = useState(0.5)
  const [balance, setBalance] = useState(0) // -1 (Left) to 1 (Right)
  const [isPulsedAmplitudeEnabled, setIsPulsedAmplitudeEnabled] = useState(false)
  const [pulseRate, setPulseRate] = useState(10) // 2-20 Hz
  const [pulseDepth, setPulseDepth] = useState(0.1) // 0 to 1 (0% to 100%)
  
  const audioContextRef = useRef(null)
  const leftOscillatorRef = useRef(null)
  const rightOscillatorRef = useRef(null)
  const leftGainRef = useRef(null)
  const rightGainRef = useRef(null)
  const masterGainRef = useRef(null)
  const mergerRef = useRef(null)
  const lfoRef = useRef(null)
  const lfoGainRef = useRef(null)

  const initAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)()
      masterGainRef.current = audioContextRef.current.createGain()
      masterGainRef.current.connect(audioContextRef.current.destination)
      // Initial volume set via useEffect
    }
  }, [])

  const startOscillators = useCallback(() => {
    if (!audioContextRef.current) {
      initAudioContext()
    }

    const ctx = audioContextRef.current

    // Resume context if suspended (required for browser autoplay policies)
    if (ctx.state === 'suspended') {
      ctx.resume()
    }

    // Ensure master gain is set to current volume
    if (masterGainRef.current) {
      masterGainRef.current.gain.setValueAtTime(volume, ctx.currentTime)
    }

    // Create merger for stereo output
    mergerRef.current = ctx.createChannelMerger(2)

    // Create left oscillator (base frequency)
    leftOscillatorRef.current = ctx.createOscillator()
    leftOscillatorRef.current.frequency.setValueAtTime(baseFrequency, ctx.currentTime)
    leftOscillatorRef.current.type = 'sine'
    
    leftGainRef.current = ctx.createGain()
    const leftVol = balance <= 0 ? 1 : 1 - balance
    leftGainRef.current.gain.setValueAtTime(leftVol, ctx.currentTime)
    leftOscillatorRef.current.connect(leftGainRef.current)
    // Connect left channel to merger's left input (input 0)
    leftGainRef.current.connect(mergerRef.current, 0, 0)
    
    // Create right oscillator (base frequency + beat frequency)
    rightOscillatorRef.current = ctx.createOscillator()
    rightOscillatorRef.current.frequency.setValueAtTime(baseFrequency + beatFrequency, ctx.currentTime)
    rightOscillatorRef.current.type = 'sine'
    
    rightGainRef.current = ctx.createGain()
    const rightVol = balance >= 0 ? 1 : 1 + balance
    rightGainRef.current.gain.setValueAtTime(rightVol, ctx.currentTime)
    rightOscillatorRef.current.connect(rightGainRef.current)
    // Connect right channel to merger's right input (input 1)
    rightGainRef.current.connect(mergerRef.current, 0, 1)
    
    // Connect merged stereo output to master gain
    mergerRef.current.connect(masterGainRef.current)

    // Setup Pulsed Amplitude (LFO)
    if (isPulsedAmplitudeEnabled) {
      lfoRef.current = ctx.createOscillator()
      lfoRef.current.type = 'sine'
      lfoRef.current.frequency.setValueAtTime(pulseRate, ctx.currentTime)
      
      lfoGainRef.current = ctx.createGain()
      lfoGainRef.current.gain.setValueAtTime(pulseDepth, ctx.currentTime)
      
      lfoRef.current.connect(lfoGainRef.current)
      lfoGainRef.current.connect(masterGainRef.current.gain)
      
      lfoRef.current.start()
    }

    leftOscillatorRef.current.start()
    rightOscillatorRef.current.start()
    setIsPlaying(true)
  }, [baseFrequency, beatFrequency, volume, initAudioContext, isPulsedAmplitudeEnabled, pulseRate, pulseDepth])

  const stopOscillators = useCallback(() => {
    if (lfoRef.current) {
      lfoRef.current.stop()
      lfoRef.current.disconnect()
      lfoRef.current = null
    }
    if (lfoGainRef.current) {
      lfoGainRef.current.disconnect()
      lfoGainRef.current = null
    }
    if (leftOscillatorRef.current) {
      leftOscillatorRef.current.stop()
      leftOscillatorRef.current.disconnect()
      leftOscillatorRef.current = null
    }
    if (rightOscillatorRef.current) {
      rightOscillatorRef.current.stop()
      rightOscillatorRef.current.disconnect()
      rightOscillatorRef.current = null
    }
    if (leftGainRef.current) {
      leftGainRef.current.disconnect()
      leftGainRef.current = null
    }
    if (rightGainRef.current) {
      rightGainRef.current.disconnect()
      rightGainRef.current = null
    }
    if (mergerRef.current) {
      mergerRef.current.disconnect()
      mergerRef.current = null
    }
    setIsPlaying(false)
  }, [])

  const togglePlayPause = useCallback(() => {
    if (isPlaying) {
      stopOscillators()
    } else {
      startOscillators()
    }
  }, [isPlaying, startOscillators, stopOscillators])

  useEffect(() => {
    if (masterGainRef.current && audioContextRef.current) {
      const ctx = audioContextRef.current
      masterGainRef.current.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.1)
    }
  }, [volume])

  useEffect(() => {
    if (isPlaying && leftOscillatorRef.current && rightOscillatorRef.current && audioContextRef.current) {
      const ctx = audioContextRef.current
      // Use exponential ramp for frequency for smoother transitions
      // We use a small time constant (0.1s) to make it feel responsive but smooth
      leftOscillatorRef.current.frequency.exponentialRampToValueAtTime(baseFrequency, ctx.currentTime + 0.1)
      rightOscillatorRef.current.frequency.exponentialRampToValueAtTime(baseFrequency + beatFrequency, ctx.currentTime + 0.1)
    }
  }, [baseFrequency, beatFrequency, isPlaying])

  useEffect(() => {
    if (isPlaying && leftGainRef.current && rightGainRef.current && audioContextRef.current) {
      const ctx = audioContextRef.current
      const leftVol = balance <= 0 ? 1 : 1 - balance
      const rightVol = balance >= 0 ? 1 : 1 + balance
      leftGainRef.current.gain.linearRampToValueAtTime(leftVol, ctx.currentTime + 0.1)
      rightGainRef.current.gain.linearRampToValueAtTime(rightVol, ctx.currentTime + 0.1)
    }
  }, [balance, isPlaying])

  useEffect(() => {
    if (isPlaying && lfoRef.current && audioContextRef.current) {
      const ctx = audioContextRef.current
      lfoRef.current.frequency.exponentialRampToValueAtTime(pulseRate, ctx.currentTime + 0.1)
    }
  }, [pulseRate, isPlaying])

  useEffect(() => {
    if (isPlaying && lfoGainRef.current && audioContextRef.current) {
      const ctx = audioContextRef.current
      lfoGainRef.current.gain.linearRampToValueAtTime(pulseDepth, ctx.currentTime + 0.1)
    }
  }, [pulseDepth, isPlaying])

  useEffect(() => {
    if (isPlaying) {
      // If pulsed amplitude is toggled while playing, we need to start/stop the LFO
      const ctx = audioContextRef.current
      if (isPulsedAmplitudeEnabled && !lfoRef.current) {
        lfoRef.current = ctx.createOscillator()
        lfoRef.current.type = 'sine'
        lfoRef.current.frequency.setValueAtTime(pulseRate, ctx.currentTime)
        
        lfoGainRef.current = ctx.createGain()
        lfoGainRef.current.gain.setValueAtTime(pulseDepth, ctx.currentTime)
        
        lfoRef.current.connect(lfoGainRef.current)
        lfoGainRef.current.connect(masterGainRef.current.gain)
        
        lfoRef.current.start()
      } else if (!isPulsedAmplitudeEnabled && lfoRef.current) {
        lfoRef.current.stop()
        lfoRef.current.disconnect()
        lfoRef.current = null
        lfoGainRef.current.disconnect()
        lfoGainRef.current = null
      }
    }
  }, [isPulsedAmplitudeEnabled, isPlaying])

  useEffect(() => {
    return () => {
      stopOscillators()
      if (audioContextRef.current) {
        audioContextRef.current.close()
      }
    }
  }, [stopOscillators])

  return {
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
  }
}

