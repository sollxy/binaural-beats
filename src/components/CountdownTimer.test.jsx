import { render, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import CountdownTimer from './CountdownTimer'

describe('CountdownTimer', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders with initial duration', () => {
    const { getByText } = render(
      <CountdownTimer duration={300} isPlaying={false} onComplete={() => {}} />
    )
    expect(getByText('05:00')).toBeInTheDocument()
  })

  it('counts down when isPlaying is true', () => {
    const { getByText } = render(
      <CountdownTimer duration={300} isPlaying={true} onComplete={() => {}} />
    )
    
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    
    expect(getByText('04:59')).toBeInTheDocument()
  })

  it('does not count down when isPlaying is false', () => {
    const { getByText } = render(
      <CountdownTimer duration={300} isPlaying={false} onComplete={() => {}} />
    )
    
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    
    expect(getByText('05:00')).toBeInTheDocument()
  })

  it('calls onComplete exactly once when timer reaches zero', () => {
    const onComplete = vi.fn()
    render(
      <CountdownTimer duration={2} isPlaying={true} onComplete={onComplete} />
    )
    
    act(() => {
      vi.advanceTimersByTime(2000)
    })
    
    expect(onComplete).toHaveBeenCalledTimes(1)
    
    // Advance more time to ensure it's not called again
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it('resets timer when duration changes', () => {
    const { getByText, rerender } = render(
      <CountdownTimer duration={300} isPlaying={false} onComplete={() => {}} />
    )
    
    rerender(<CountdownTimer duration={600} isPlaying={false} onComplete={() => {}} />)
    
    expect(getByText('10:00')).toBeInTheDocument()
  })
})
