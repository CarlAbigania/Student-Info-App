import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SearchBar from '../components/SearchBar'

export default function StudentsPage() {
  const [students, setStudents] = useState([])
  const [filteredStudents, setFilteredStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [viewMode, setViewMode] = useState('table')

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true)
        
        // Filipino student data with local companies and emails
        const filipinoStudentsData = [
          {
            id: 1,
            name: 'Maria Santos',
            email: 'maria.santos@deped.gov.ph',
            company: 'Departamento ng Edukasyon',
            website: 'deped.gov.ph'
          },
          {
            id: 2,
            name: 'Juan Reyes',
            email: 'juan.reyes@ust.edu.ph',
            company: 'University of Santo Tomas',
            website: 'ust.edu.ph'
          },
          {
            id: 3,
            name: 'Rosa Garcia',
            email: 'rosa.garcia@up.edu.ph',
            company: 'University of the Philippines',
            website: 'up.edu.ph'
          },
          {
            id: 4,
            name: 'Miguel Cruz',
            email: 'miguel.cruz@dlsu.edu.ph',
            company: 'De La Salle University',
            website: 'dlsu.edu.ph'
          },
          {
            id: 5,
            name: 'Ana Fernandez',
            email: 'ana.fernandez@ateneo.edu.ph',
            company: 'Ateneo de Manila University',
            website: 'ateneo.edu.ph'
          },
          {
            id: 6,
            name: 'Carlos Morales',
            email: 'carlos.morales@mapua.edu.ph',
            company: 'Mapúa University',
            website: 'mapua.edu.ph'
          },
          {
            id: 7,
            name: 'Isabella Ramos',
            email: 'isabella.ramos@pup.edu.ph',
            company: 'Polytechnic University of the Philippines',
            website: 'pup.edu.ph'
          },
          {
            id: 8,
            name: 'Antonio Villanueva',
            email: 'antonio.villanueva@admu.edu.ph',
            company: 'Adamson University',
            website: 'admu.edu.ph'
          },
          {
            id: 9,
            name: 'Lucia Mendoza',
            email: 'lucia.mendoza@ceu.edu.ph',
            company: 'Colegio de San Juan de Letran',
            website: 'ceu.edu.ph'
          },
          {
            id: 10,
            name: 'Valerie Santos',
            email: 'valerie.santos@pnc.edu.ph',
            company: 'Pamantasan ng Cabuyao',
            website: 'pnc.edu.ph'
          }
        ]

        setStudents(filipinoStudentsData)
        setFilteredStudents(filipinoStudentsData)
        setError(null)
      } catch (err) {
        setError(err.message)
        setStudents([])
      } finally {
        setLoading(false)
      }
    }

    fetchStudents()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-3 border-slate-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg text-slate-600 font-medium">Loading students...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-red-50 flex items-center justify-center px-6">
        <div className="text-center max-w-md bg-white p-8 rounded-xl shadow-lg border border-red-200">
          <div className="text-6xl mb-4">⚠️</div>
          <p className="text-xl text-slate-900 font-semibold mb-2">Unable to Load Students</p>
          <p className="text-slate-600 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-lg transition-smooth hover:from-blue-700 hover:to-blue-800 active:scale-95 shadow-md"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Header Section */}
        <div className="mb-12 animate-slide-in-down">
          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent mb-3">
            Students Directory
          </h2>
          <p className="text-lg text-slate-600 mb-6">Manage and explore all student information in one place</p>
          <div className="h-1.5 w-24 bg-gradient-to-r from-blue-600 via-emerald-500 to-blue-600 rounded-full"></div>
        </div>

        <SearchBar students={students} onFilter={setFilteredStudents} />

        {/* View Toggle */}
        <div className="flex gap-2 mb-6 animate-slide-in-up">
          <button
            onClick={() => setViewMode('table')}
            className={`px-4 py-2.5 rounded-lg font-medium transition-smooth flex items-center gap-2 ${
              viewMode === 'table'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
            }`}
          >
            <span>📋</span> Table View
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`px-4 py-2.5 rounded-lg font-medium transition-smooth flex items-center gap-2 ${
              viewMode === 'grid'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
            }`}
          >
            <span>🎯</span> Card View
          </button>
        </div>

        {/* Table View */}
        {viewMode === 'table' && (
          <div className="card overflow-hidden animate-scale-in shadow-lg border border-slate-200">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <span>📋</span> Student List
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-100 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Name</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 hidden sm:table-cell">Email</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 hidden lg:table-cell">Company</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 hidden md:table-cell">Website</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredStudents.length > 0 ? (
                    filteredStudents.map((student, index) => (
                      <tr
                        key={student.id}
                        className="transition-smooth hover:bg-blue-50 animate-slide-in-up cursor-pointer"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <td className="px-6 py-4 text-sm text-slate-900 font-medium">
                          <span className="inline-block w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 text-white text-xs flex items-center justify-center font-bold">{student.id}</span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-900 font-medium">
                          <Link
                            to={`/student/${student.id}`}
                            className="hover:text-blue-600 transition-colors hover:underline"
                          >
                            {student.name}
                          </Link>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600 hidden sm:table-cell">{student.email}</td>
                        <td className="px-6 py-4 text-sm text-slate-600 hidden lg:table-cell">{student.company}</td>
                        <td className="px-6 py-4 text-sm hidden md:table-cell">
                          <a
                            href={`https://${student.website}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 font-medium hover:text-blue-800 transition-smooth underline decoration-blue-300 hover:decoration-blue-600"
                          >
                            {student.website}
                          </a>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="px-6 py-8 text-center">
                        <p className="text-slate-600 font-medium">No students found matching your criteria.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Grid View */}
        {viewMode === 'grid' && (
          <div>
            {filteredStudents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredStudents.map((student, index) => (
                  <Link
                    key={student.id}
                    to={`/student/${student.id}`}
                    className="group bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden animate-scale-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="h-2 bg-gradient-to-r from-blue-600 to-emerald-600"></div>
                    <div className="p-6">
                      {/* ID Badge */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 text-white flex items-center justify-center font-bold">
                          {student.id}
                        </div>
                        <span className="text-2xl">📚</span>
                      </div>

                      {/* Name */}
                      <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                        {student.name}
                      </h3>

                      {/* Company */}
                      <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                        <span className="font-semibold">🏢</span> {student.company}
                      </p>

                      {/* Divider */}
                      <div className="border-t border-slate-200 my-4"></div>

                      {/* Email */}
                      <div className="mb-3">
                        <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-1">Email</p>
                        <a
                          href={`mailto:${student.email}`}
                          className="text-sm text-blue-600 hover:text-blue-700 break-all transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {student.email}
                        </a>
                      </div>

                      {/* Website */}
                      <div className="mb-4">
                        <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-1">Website</p>
                        <a
                          href={`https://${student.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-emerald-600 hover:text-emerald-700 transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {student.website}
                        </a>
                      </div>

                      {/* CTA */}
                      <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg transition-all hover:bg-blue-700 active:scale-95">
                        View Profile →
                      </button>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-slate-600 font-medium text-lg">No students found matching your criteria.</p>
              </div>
            )}
          </div>
        )}

        {/* Summary Card */}
        <div className="mt-8 p-6 bg-gradient-to-br from-emerald-50 to-blue-50 border border-emerald-200 rounded-xl shadow-sm animate-slide-in-up">
          <div className="flex items-center justify-between">
            <p className="text-slate-700">
              <span className="font-semibold text-emerald-600 text-lg">{filteredStudents.length}</span>
              <span className="text-slate-600"> of </span>
              <span className="font-semibold text-blue-600 text-lg">{students.length}</span>
              <span className="text-slate-600"> students displayed.</span>
            </p>
            <span className="text-2xl">✨</span>
          </div>
        </div>
      </div>
    </div>
  )
}
