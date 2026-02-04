import { useState } from 'react'

export default function StudentComponent({ name, course, year, onToggle }) {
  const [isActive, setIsActive] = useState(true)

  const handleToggle = () => {
    setIsActive(!isActive)
    onToggle && onToggle()
  }

  return (
    <div className={`card p-6 animate-scale-in border-l-4 ${isActive ? 'border-l-blue-500' : 'border-l-slate-300 opacity-60'}`}>
      <div className="mb-5">
        <h3 className="text-xl font-semibold text-slate-900 mb-3 leading-tight">{name}</h3>
        <div className="space-y-2">
          <p className="text-sm text-slate-600 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
            <span><strong className="text-slate-900">Course:</strong> {course}</span>
          </p>
          <p className="text-sm text-slate-600 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
            <span><strong className="text-slate-900">Year:</strong> {year}</span>
          </p>
        </div>
      </div>
      <button
        onClick={handleToggle}
        className={`w-full py-2.5 font-medium rounded-lg transition-smooth ${
          isActive
            ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 active:scale-95 shadow-md hover:shadow-lg'
            : 'bg-slate-200 text-slate-900 hover:bg-slate-300 active:scale-95'
        }`}
      >
        {isActive ? 'Mark Inactive' : 'Mark Active'}
      </button>
    </div>
  )
}
