import { useEffect, useRef } from 'react'

const FrequencyVisualizer = ({ baseFrequency, beatFrequency, isPlaying }) => {
  const canvasRef = useRef(null)
  const animationFrameRef = useRef(null)
  const timeRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height

    const draw = () => {
      if (!isPlaying) {
        ctx.fillStyle = '#0f172a'
        ctx.fillRect(0, 0, width, height)
        return
      }

      // Clear canvas with dark background
      ctx.fillStyle = '#0f172a'
      ctx.fillRect(0, 0, width, height)

      timeRef.current += 0.02

      // Draw left channel waveform (base frequency)
      ctx.strokeStyle = '#3b82f6' // Blue
      ctx.lineWidth = 2
      ctx.beginPath()
      
      const leftFreq = baseFrequency
      const leftAmplitude = height * 0.3
      const centerY = height / 2

      for (let x = 0; x < width; x++) {
        const t = (x / width) * Math.PI * 4 + timeRef.current * leftFreq * 0.01
        const y = centerY - leftAmplitude * Math.sin(t)
        if (x === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }
      ctx.stroke()

      // Draw right channel waveform (base + beat frequency)
      ctx.strokeStyle = '#8b5cf6' // Purple
      ctx.lineWidth = 2
      ctx.beginPath()

      const rightFreq = baseFrequency + beatFrequency
      const rightAmplitude = height * 0.3

      for (let x = 0; x < width; x++) {
        const t = (x / width) * Math.PI * 4 + timeRef.current * rightFreq * 0.01
        const y = centerY + rightAmplitude * Math.sin(t)
        if (x === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }
      ctx.stroke()

      // Draw center line
      ctx.strokeStyle = '#334155'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, centerY)
      ctx.lineTo(width, centerY)
      ctx.stroke()

      // Draw frequency labels
      ctx.fillStyle = '#94a3b8'
      ctx.font = '12px sans-serif'
      ctx.textAlign = 'left'
      ctx.fillText(`Left: ${baseFrequency.toFixed(1)} Hz`, 10, 20)
      ctx.fillText(`Right: ${(baseFrequency + beatFrequency).toFixed(1)} Hz`, 10, height - 10)
      ctx.fillText(`Beat: ${beatFrequency.toFixed(1)} Hz`, width - 150, height - 10)

      animationFrameRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [baseFrequency, beatFrequency, isPlaying])

  return (
    <div className="w-full mb-6">
      <canvas
        ref={canvasRef}
        width={800}
        height={200}
        className="w-full h-48 rounded-lg border border-slate-700 bg-slate-900"
        style={{ maxWidth: '100%', height: 'auto' }}
      />
    </div>
  )
}

export default FrequencyVisualizer


