// Gateway Group Presets
const gatewayPresets = [
  {
    id: 'focus-10-basic',
    name: 'Focus 10: Mind Awake, Body Asleep',
    description: 'First experience of the Mind Awake, Body Asleep state',
    baseFrequency: 100,
    beatFrequency: 4.5,
    duration: 45 * 60,
    tags: ['Deep physical relaxation', 'Heightened mental awareness', 'Detachment from physical sensations'],
  },
  {
    id: 'focus-10-advanced',
    name: 'Focus 10: Advanced',
    description: 'Deepening the Focus 10 experience with resonant tuning',
    baseFrequency: 136.1,
    beatFrequency: 5.5,
    duration: 45 * 60,
    tags: ['Deeper state access', 'Enhanced mind-body separation', 'Increased energy awareness'],
  },
  {
    id: 'focus-10-problem-solving',
    name: 'Focus 10: Problem Solving',
    description: 'Using Focus 10 state for creative problem solving',
    baseFrequency: 210.42,
    beatFrequency: 6.3,
    duration: 40 * 60,
    tags: ['Enhanced creativity', 'Subconscious problem solving', 'Intuitive insights'],
  },
  {
    id: 'focus-12-expanded',
    name: 'Focus 12: Expanded Awareness',
    description: 'First exposure to the expanded awareness state',
    baseFrequency: 210,
    beatFrequency: 7.5,
    duration: 50 * 60,
    tags: ['Expanded perception', 'Access to deeper consciousness', 'Enhanced intuitive abilities'],
  },
  {
    id: 'focus-12-energy-bar',
    name: 'Focus 12: Energy Bar Tool',
    description: 'Energy manipulation technique for healing and manifestation',
    baseFrequency: 144,
    beatFrequency: 8.4,
    duration: 45 * 60,
    tags: ['Energy manipulation skills', 'Self-healing capabilities', 'Manifestation practice'],
  },
  {
    id: 'focus-15-no-time',
    name: 'Focus 15: No Time State',
    description: 'Accessing the state beyond time and space',
    baseFrequency: 136.1,
    beatFrequency: 3.5,
    duration: 60 * 60,
    tags: ['Transcending time perception', 'Accessing non-physical reality', 'Higher consciousness states'],
  },
  {
    id: 'focus-15-future-patterning',
    name: 'Focus 15: Future Patterning',
    description: 'Exploring and influencing potential future timelines',
    baseFrequency: 144,
    beatFrequency: 4.5,
    duration: 55 * 60,
    tags: ['Future timeline exploration', 'Probability shifting', 'Precognitive development'],
  },
  {
    id: 'focus-21-energy-systems',
    name: 'Focus 21: Other Energy Systems',
    description: 'Introduction to interdimensional consciousness',
    baseFrequency: 288,
    beatFrequency: 1.5,
    duration: 70 * 60,
    tags: ['Advanced consciousness exploration', 'Interdimensional awareness', 'Contact with non-physical entities'],
  },
]

// Relaxation Group Presets
const relaxationPresets = [
  {
    id: 'deep-relaxation',
    name: 'Deep Relaxation',
    description: 'Reduces stress and anxiety with gentle alpha waves',
    baseFrequency: 220,
    beatFrequency: 10,
    duration: 20 * 60,
    tags: ['Stress relief', 'Anxiety reduction', 'Mental clarity'],
  },
]

// Meditation Group Presets
const meditationPresets = [
  {
    id: 'meditation-enhancement',
    name: 'Meditation Enhancement',
    description: 'Facilitates deeper meditation with theta waves',
    baseFrequency: 432,
    beatFrequency: 6,
    duration: 20 * 60,
    tags: ['Deeper meditation', 'Spiritual awareness', 'Mind-body connection'],
  },
  {
    id: 'healing-resonance',
    name: 'Healing Resonance',
    description: 'Promotes physical healing and relaxation with the "miracle tone"',
    baseFrequency: 528,
    beatFrequency: 5,
    duration: 30 * 60,
    tags: ['Cell regeneration', 'DNA repair', 'Overall wellbeing'],
  },
]

// Concentration Group Presets
const concentrationPresets = [
  {
    id: 'deep-focus',
    name: 'Deep Focus',
    description: 'Enhances concentration and problem-solving with beta waves',
    baseFrequency: 250,
    beatFrequency: 15,
    duration: 30 * 60,
    tags: ['Improved concentration', 'Mental endurance', 'Problem solving'],
  },
  {
    id: 'creative-flow',
    name: 'Creative Flow',
    description: 'Stimulates creativity and imagination with alpha-theta waves',
    baseFrequency: 210,
    beatFrequency: 7.5,
    duration: 25 * 60,
    tags: ['Enhanced creativity', 'New perspectives', 'Flow state'],
  },
]

// Lucid Dream Group Presets
const lucidDreamPresets = [
  {
    id: 'basic-lucid-dreaming',
    name: 'Basic Lucid Dreaming',
    description: 'Gentle theta entrainment for lucid dream induction',
    baseFrequency: 200,
    beatFrequency: 4.5,
    duration: 45 * 60,
    tags: ['Dream awareness', 'Easier dream recall', 'Gentle induction'],
  },
  {
    id: 'advanced-lucid-dreaming',
    name: 'Advanced Lucid Dreaming',
    description: 'Theta-alpha mix for deeper dream awareness',
    baseFrequency: 210,
    beatFrequency: 6,
    duration: 60 * 60,
    tags: ['Increased dream control', 'Longer lucid dreams', 'Enhanced awareness'],
  },
  {
    id: 'gamma-enhanced-dreams',
    name: 'Gamma-Enhanced Dreams',
    description: 'Adds gamma components to mimic lucid dream brain activity',
    baseFrequency: 220,
    beatFrequency: 5,
    duration: 40 * 60,
    tags: ['Heightened dream consciousness', 'Vivid dream scenarios', 'Greater recall'],
  },
  {
    id: 'wbtb',
    name: 'Wake-Back-To-Bed (WBTB)',
    description: 'Specialized sequence for the WBTB lucid dreaming technique',
    baseFrequency: 200,
    beatFrequency: 4,
    duration: 90 * 60,
    tags: ['Targeted wake-up timing', 'REM-focused induction', 'High success rate'],
  },
]

// Astral Travel Group Presets
const astralTravelPresets = [
  {
    id: 'deep-theta-astral',
    name: 'Deep Theta Astral',
    description: 'Theta waves focused at 6.3 Hz for astral travel',
    baseFrequency: 200,
    beatFrequency: 6.3,
    duration: 60 * 60,
    tags: ['Astral projection', 'Out-of-body experience', 'Heightened awareness'],
  },
  {
    id: 'epsilon-lambda-mix',
    name: 'Epsilon-Lambda Mix',
    description: 'Combined very low and high frequencies for separation',
    baseFrequency: 100,
    beatFrequency: 0.5,
    duration: 45 * 60,
    tags: ['Energy body separation', 'Vibrational state', 'Ethereal awareness'],
  },
  {
    id: '777-hz-cosmic',
    name: '777 Hz Cosmic',
    description: 'Special frequency associated with spiritual travel',
    baseFrequency: 777,
    beatFrequency: 7.7,
    duration: 30 * 60,
    tags: ['Spiritual connectivity', 'Higher consciousness', 'Dimensional shifting'],
  },
  {
    id: 'vibrational-stage',
    name: 'Vibrational Stage',
    description: 'Progressive frequencies to navigate the vibrational stage',
    baseFrequency: 210,
    beatFrequency: 6.5,
    duration: 40 * 60,
    tags: ['Intensified vibrations', 'Energy activation', 'Separation assistance'],
  },
  {
    id: 'full-astral-journey',
    name: 'Full Astral Journey',
    description: 'Complete guided sequence through all stages of astral projection',
    baseFrequency: 200,
    beatFrequency: 10,
    duration: 75 * 60,
    tags: ['Complete experience', 'Guided process', 'Safe return'],
  },
]

// Remote Viewing Group Presets
const remoteViewingPresets = [
  {
    id: 'theta-delta-mix',
    name: 'Theta-Delta Mix',
    description: 'Optimal 4 Hz frequency for remote viewing information reception',
    baseFrequency: 100,
    beatFrequency: 4,
    duration: 30 * 60,
    tags: ['Enhanced receptivity', 'Improved intuition', 'Signal clarity'],
  },
  {
    id: 'alpha-enhancement',
    name: 'Alpha Enhancement',
    description: 'Alert but relaxed state for data analysis and processing',
    baseFrequency: 120,
    beatFrequency: 10,
    duration: 25 * 60,
    tags: ['Mental clarity', 'Data analysis', 'Enhanced recall'],
  },
  {
    id: 'beta-theta-cycling',
    name: 'Beta-Theta Cycling',
    description: 'Alternates between focus and receptivity for optimal information flow',
    baseFrequency: 160,
    beatFrequency: 5,
    duration: 45 * 60,
    tags: ['Balanced reception', 'Improved focus', 'Enhanced perception'],
  },
  {
    id: 'focused-viewing',
    name: 'Focused Viewing',
    description: 'Targeted frequency set with interval markers for guided sessions',
    baseFrequency: 140,
    beatFrequency: 4.5,
    duration: 35 * 60,
    tags: ['Target focus', 'Time awareness', 'Structured viewing'],
  },
  {
    id: 'crv-protocol',
    name: 'CRV Protocol',
    description: 'Specialized frequency progression for Coordinate Remote Viewing method',
    baseFrequency: 200,
    beatFrequency: 5,
    duration: 45 * 60,
    tags: ['6-stage progression', 'Structured protocol', 'Analytical enhancement'],
  },
  {
    id: 'erv-protocol',
    name: 'ERV Protocol',
    description: 'Extended Remote Viewing with deeper delta wave entrainment',
    baseFrequency: 100,
    beatFrequency: 3,
    duration: 60 * 60,
    tags: ['Deep receptivity', 'Extended duration', 'Enhanced detail'],
  },
  {
    id: 'arv-protocol',
    name: 'ARV Protocol',
    description: 'Associative Remote Viewing specialized frequency patterns',
    baseFrequency: 180,
    beatFrequency: 10,
    duration: 30 * 60,
    tags: ['Associative thinking', 'Future outcomes', 'Pattern recognition'],
  },
]

// Sleeping Group Presets
const sleepingPresets = [
  {
    id: 'sleep-induction',
    name: 'Sleep Induction',
    description: 'Helps you fall asleep faster with delta waves',
    baseFrequency: 180,
    beatFrequency: 3,
    duration: 45 * 60,
    tags: ['Fall asleep faster', 'Deeper sleep', 'Dream enhancement'],
  },
]

// Define preset groups
export const presetGroups = [
  {
    id: 'gateway',
    name: 'Gateway',
    description: 'Gateway Experience states and techniques',
    color: 'blue',
    presets: gatewayPresets,
  },
  {
    id: 'relaxation',
    name: 'Relaxation',
    description: 'Deep relaxation and stress relief',
    color: 'purple',
    presets: relaxationPresets,
  },
  {
    id: 'meditation',
    name: 'Meditation',
    description: 'Meditation and mindfulness practices',
    color: 'indigo',
    presets: meditationPresets,
  },
  {
    id: 'concentration',
    name: 'Concentration',
    description: 'Enhanced focus and mental clarity',
    color: 'cyan',
    presets: concentrationPresets,
  },
  {
    id: 'lucid-dream',
    name: 'Lucid Dream',
    description: 'Lucid dreaming and dream control',
    color: 'violet',
    presets: lucidDreamPresets,
  },
  {
    id: 'astral-travel',
    name: 'Astral Travel',
    description: 'Out-of-body experiences and astral projection',
    color: 'pink',
    presets: astralTravelPresets,
  },
  {
    id: 'remote-viewing',
    name: 'Remote Viewing',
    description: 'Remote viewing and psychic abilities',
    color: 'amber',
    presets: remoteViewingPresets,
  },
  {
    id: 'sleeping',
    name: 'Sleeping',
    description: 'Deep sleep and rest',
    color: 'emerald',
    presets: sleepingPresets,
  },
]

// Journey Presets
export const journeyPresets = [
  {
    id: 'journey-deep-dive',
    name: 'Deep Consciousness Dive',
    description: 'A progressive journey from relaxation to deep theta states',
    color: '#3b82f6',
    tags: ['Meditation', 'Deep State'],
    steps: [
      { ...relaxationPresets[0], duration: 10 * 60 },
      { ...meditationPresets[0], duration: 15 * 60 },
      { ...gatewayPresets[0], duration: 20 * 60 }
    ]
  },
  {
    id: 'journey-creative-boost',
    name: 'Creative Spark',
    description: 'Quick sequence to unlock flow state and creativity',
    color: '#ec4899',
    tags: ['Creativity', 'Flow'],
    steps: [
      { ...concentrationPresets[1], duration: 5 * 60 },
      { ...meditationPresets[0], duration: 10 * 60 },
      { ...concentrationPresets[0], duration: 10 * 60 }
    ]
  }
]

// Helper function to get all presets
export const getAllPresets = () => {
  return presetGroups.flatMap(group => 
    group.presets.map(preset => ({
      ...preset,
      groupId: group.id,
      groupName: group.name,
    }))
  )
}
