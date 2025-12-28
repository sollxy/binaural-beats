export const getGroupColorClasses = (group, isSelected) => {
  if (!isSelected) {
    return 'border-slate-700 bg-slate-700/50 hover:border-slate-600 hover:bg-slate-700'
  }
  
  const colorMap = {
    blue: 'border-blue-500 bg-blue-500/20 shadow-lg shadow-blue-500/30',
    purple: 'border-purple-500 bg-purple-500/20 shadow-lg shadow-purple-500/30',
    indigo: 'border-indigo-500 bg-indigo-500/20 shadow-lg shadow-indigo-500/30',
    cyan: 'border-cyan-500 bg-cyan-500/20 shadow-lg shadow-cyan-500/30',
    violet: 'border-violet-500 bg-violet-500/20 shadow-lg shadow-violet-500/30',
    pink: 'border-pink-500 bg-pink-500/20 shadow-lg shadow-pink-500/30',
    amber: 'border-amber-500 bg-amber-500/20 shadow-lg shadow-amber-500/30',
    emerald: 'border-emerald-500 bg-emerald-500/20 shadow-lg shadow-emerald-500/30',
    green: 'border-green-500 bg-green-500/20 shadow-lg shadow-green-500/30',
  }
  
  return colorMap[group.color] || colorMap.blue
}

export const getPresetColorClasses = (group, isSelected) => {
  if (!isSelected) {
    return 'border-slate-600 bg-slate-800/50 hover:border-slate-500 hover:bg-slate-800'
  }
  
  const colorMap = {
    blue: 'border-blue-400 bg-blue-500/30 shadow-md shadow-blue-500/20',
    purple: 'border-purple-400 bg-purple-500/30 shadow-md shadow-purple-500/20',
    indigo: 'border-indigo-400 bg-indigo-500/30 shadow-md shadow-indigo-500/20',
    cyan: 'border-cyan-400 bg-cyan-500/30 shadow-md shadow-cyan-500/20',
    violet: 'border-violet-400 bg-violet-500/30 shadow-md shadow-violet-500/20',
    pink: 'border-pink-400 bg-pink-500/30 shadow-md shadow-pink-500/20',
    amber: 'border-amber-400 bg-amber-500/30 shadow-md shadow-amber-500/20',
    emerald: 'border-emerald-400 bg-emerald-500/30 shadow-md shadow-emerald-500/20',
    green: 'border-green-400 bg-green-500/30 shadow-md shadow-green-500/20',
  }
  
  return colorMap[group.color] || colorMap.blue
}
