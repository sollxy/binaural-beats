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
  const compressorRef = useRef(null)
  const mergerRef = useRef(null)
  const lfoRef = useRef(null)
  const lfoGainRef = useRef(null)

  const initAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)()
      
      // Create master compressor to prevent clipping when LFO is added to max volume
      compressorRef.current = audioContextRef.current.createDynamicsCompressor()
      compressorRef.current.threshold.setValueAtTime(-3, audioContextRef.current.currentTime)
      compressorRef.current.knee.setValueAtTime(10, audioContextRef.current.currentTime)
      compressorRef.current.ratio.setValueAtTime(10, audioContextRef.current.currentTime)
      compressorRef.current.attack.setValueAtTime(0.01, audioContextRef.current.currentTime)
      compressorRef.current.release.setValueAtTime(0.25, audioContextRef.current.currentTime)
      
      masterGainRef.current = audioContextRef.current.createGain()
      masterGainRef.current.connect(compressorRef.current)
      compressorRef.current.connect(audioContextRef.current.destination)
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

    // Set master gain to 0 and fade in to avoid clicks
    if (masterGainRef.current) {
      masterGainRef.current.gain.cancelScheduledValues(ctx.currentTime)
      masterGainRef.current.gain.setValueAtTime(0, ctx.currentTime)
      masterGainRef.current.gain.setTargetAtTime(volume, ctx.currentTime, 0.05)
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
  }, [baseFrequency, beatFrequency, volume, initAudioContext, isPulsedAmplitudeEnabled, pulseRate, pulseDepth, balance])

  const stopOscillators = useCallback(() => {
    const ctx = audioContextRef.current
    if (ctx && masterGainRef.current) {
        // Fade out slightly to avoid clicks
        masterGainRef.current.gain.cancelScheduledValues(ctx.currentTime)
        masterGainRef.current.gain.setValueAtTime(masterGainRef.current.gain.value, ctx.currentTime)
        masterGainRef.current.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.05)
    }

    // Delay destruction slightly to allow fade out
    setTimeout(() => {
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
    }, 50)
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
      masterGainRef.current.gain.cancelScheduledValues(ctx.currentTime)
      masterGainRef.current.gain.setTargetAtTime(volume, ctx.currentTime, 0.05)
    }
  }, [volume])

  useEffect(() => {
    if (isPlaying && leftOscillatorRef.current && rightOscillatorRef.current && audioContextRef.current) {
      const ctx = audioContextRef.current
      // cancel scheduled values first then use setTargetAtTime which does not pop
      leftOscillatorRef.current.frequency.cancelScheduledValues(ctx.currentTime)
      rightOscillatorRef.current.frequency.cancelScheduledValues(ctx.currentTime)
      leftOscillatorRef.current.frequency.setTargetAtTime(baseFrequency, ctx.currentTime, 0.05)
      rightOscillatorRef.current.frequency.setTargetAtTime(baseFrequency + beatFrequency, ctx.currentTime, 0.05)
    }
  }, [baseFrequency, beatFrequency, isPlaying])

  useEffect(() => {
    if (isPlaying && leftGainRef.current && rightGainRef.current && audioContextRef.current) {
      const ctx = audioContextRef.current
      const leftVol = balance <= 0 ? 1 : 1 - balance
      const rightVol = balance >= 0 ? 1 : 1 + balance
      
      leftGainRef.current.gain.cancelScheduledValues(ctx.currentTime)
      rightGainRef.current.gain.cancelScheduledValues(ctx.currentTime)
      leftGainRef.current.gain.setTargetAtTime(leftVol, ctx.currentTime, 0.05)
      rightGainRef.current.gain.setTargetAtTime(rightVol, ctx.currentTime, 0.05)
    }
  }, [balance, isPlaying])

  useEffect(() => {
    if (isPlaying && lfoRef.current && audioContextRef.current) {
      const ctx = audioContextRef.current
      lfoRef.current.frequency.cancelScheduledValues(ctx.currentTime)
      lfoRef.current.frequency.setTargetAtTime(pulseRate, ctx.currentTime, 0.05)
    }
  }, [pulseRate, isPlaying])

  useEffect(() => {
    if (isPlaying && lfoGainRef.current && audioContextRef.current) {
      const ctx = audioContextRef.current
      lfoGainRef.current.gain.cancelScheduledValues(ctx.currentTime)
      lfoGainRef.current.gain.setTargetAtTime(pulseDepth, ctx.currentTime, 0.05)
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

