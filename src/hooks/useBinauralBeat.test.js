import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useBinauralBeat } from './useBinauralBeat'

// Mock Web Audio API
const mockOscillator = {
  frequency: { value: 0, setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn(), cancelScheduledValues: vi.fn(), setTargetAtTime: vi.fn() },
  start: vi.fn(),
  stop: vi.fn(),
  connect: vi.fn(),
  disconnect: vi.fn(),
  type: 'sine'
}

const mockGain = {
  gain: { value: 0, setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn(), cancelScheduledValues: vi.fn(), setTargetAtTime: vi.fn() },
  connect: vi.fn(),
  disconnect: vi.fn()
}

const mockCompressor = {
  threshold: { value: 0, setValueAtTime: vi.fn(), cancelScheduledValues: vi.fn(), setTargetAtTime: vi.fn() },
  knee: { value: 0, setValueAtTime: vi.fn(), cancelScheduledValues: vi.fn(), setTargetAtTime: vi.fn() },
  ratio: { value: 0, setValueAtTime: vi.fn(), cancelScheduledValues: vi.fn(), setTargetAtTime: vi.fn() },
  attack: { value: 0, setValueAtTime: vi.fn(), cancelScheduledValues: vi.fn(), setTargetAtTime: vi.fn() },
  release: { value: 0, setValueAtTime: vi.fn(), cancelScheduledValues: vi.fn(), setTargetAtTime: vi.fn() },
  connect: vi.fn(),
  disconnect: vi.fn()
}

class MockAudioContext {
  constructor() {
    this.createOscillator = vi.fn(() => ({
      ...mockOscillator,
      frequency: { ...mockOscillator.frequency },
      start: vi.fn(),
      stop: vi.fn(),
      connect: vi.fn(),
      disconnect: vi.fn()
    }))
    this.createGain = vi.fn(() => ({
      ...mockGain,
      gain: { ...mockGain.gain },
      connect: vi.fn(),
      disconnect: vi.fn()
    }))
    this.createChannelMerger = vi.fn(() => ({
      connect: vi.fn(),
      disconnect: vi.fn()
    }))
    this.destination = {}
    this.currentTime = 0
    this.state = 'suspended'
    this.resume = vi.fn().mockResolvedValue()
    this.close = vi.fn().mockResolvedValue()
  }
}

const mockAudioContext = vi.fn().mockImplementation(function () {
  return {
    createOscillator: vi.fn(() => ({
      ...mockOscillator,
      frequency: { ...mockOscillator.frequency },
      start: vi.fn(),
      stop: vi.fn(),
      connect: vi.fn(),
      disconnect: vi.fn()
    })),
    createGain: vi.fn(() => ({
      ...mockGain,
      gain: { ...mockGain.gain },
      connect: vi.fn(),
      disconnect: vi.fn()
    })),
    createChannelMerger: vi.fn(() => ({
      connect: vi.fn(),
      disconnect: vi.fn()
    })),
    createDynamicsCompressor: vi.fn(() => ({
      ...mockCompressor,
      threshold: { ...mockCompressor.threshold },
      knee: { ...mockCompressor.knee },
      ratio: { ...mockCompressor.ratio },
      attack: { ...mockCompressor.attack },
      release: { ...mockCompressor.release },
    })),
    destination: {},
    currentTime: 0,
    state: 'suspended',
    resume: vi.fn().mockResolvedValue(),
    close: vi.fn().mockResolvedValue()
  }
})

global.window.AudioContext = mockAudioContext
global.window.webkitAudioContext = mockAudioContext

describe('useBinauralBeat', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('initializes with default values', () => {
    const { result } = renderHook(() => useBinauralBeat())
    expect(result.current.isPlaying).toBe(false)
    expect(result.current.baseFrequency).toBe(100)
    expect(result.current.beatFrequency).toBe(4.5)
    expect(result.current.volume).toBe(0.5)
  })

  it('toggles play/pause', async () => {
    const { result } = renderHook(() => useBinauralBeat())

    await act(async () => {
      result.current.togglePlayPause()
    })

    expect(result.current.isPlaying).toBe(true)
    expect(window.AudioContext).toHaveBeenCalled()
  })

  it('updates volume smoothly', () => {
    const { result } = renderHook(() => useBinauralBeat())

    // First start to initialize nodes
    act(() => {
      result.current.togglePlayPause()
    })

    act(() => {
      result.current.setVolume(0.8)
    })

    expect(result.current.volume).toBe(0.8)
  })

  it('updates frequencies smoothly', () => {
    const { result } = renderHook(() => useBinauralBeat())

    act(() => {
      result.current.togglePlayPause()
    })

    act(() => {
      result.current.setBaseFrequency(200)
    })

    expect(result.current.baseFrequency).toBe(200)
  })
})
