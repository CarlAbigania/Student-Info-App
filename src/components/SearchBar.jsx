import { useState } from 'react'

export default function SearchBar({ students, onFilter }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [courseFilter, setCourseFilter] = useState('all')

  const handleSearch = (value) => {
    setSearchTerm(value)
    filterStudents(value, courseFilter)
  }

  const handleCourseFilter = (value) => {
    setCourseFilter(value)
    filterStudents(searchTerm, value)
  }

  const filterStudents = (search, course) => {
    let filtered = students

    if (search) {
      filtered = filtered.filter(student =>
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.email.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (course !== 'all') {
      filtered = filtered.filter(student => student.company === course)
    }

    onFilter(filtered)
  }

  const uniqueCompanies = [...new Set(students.map(s => s.company))].sort()

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200 mb-6 animate-slide-in-down">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Search by Name or Email
          </label>
          <input
            type="text"
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-smooth"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Filter by Company
          </label>
          <select
            value={courseFilter}
            onChange={(e) => handleCourseFilter(e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-smooth"
          >
            <option value="all">All Companies</option>
            {uniqueCompanies.map((company) => (
              <option key={company} value={company}>
                {company}
              </option>
            ))}
          </select>
        </div>
      </div>

      {(searchTerm || courseFilter !== 'all') && (
        <button
          onClick={() => {
            setSearchTerm('')
            setCourseFilter('all')
            onFilter(students)
          }}
          className="mt-4 px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 font-medium transition-smooth"
        >
          Clear Filters
        </button>
      )}
    </div>
  )
}
