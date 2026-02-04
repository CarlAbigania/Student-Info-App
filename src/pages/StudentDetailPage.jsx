import { useParams, useNavigate, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

// All student data
const STUDENTS_DATA = [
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

export default function StudentDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [student, setStudent] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const foundStudent = STUDENTS_DATA.find(s => s.id === parseInt(id))
    setStudent(foundStudent)
    setLoading(false)
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-3 border-slate-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg text-slate-600 font-medium">Loading student details...</p>
        </div>
      </div>
    )
  }

  if (!student) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-red-50">
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <div className="text-6xl mb-4">📚</div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Student Not Found</h2>
          <p className="text-slate-600 mb-6">The student you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/students')}
            className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-lg transition-smooth hover:from-blue-700 hover:to-blue-800 active:scale-95 shadow-md"
          >
            Back to Students
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Back Button */}
        <button
          onClick={() => navigate('/students')}
          className="mb-8 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-smooth flex items-center gap-2"
        >
          ← Back to Students
        </button>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden animate-scale-in">
          {/* Gradient Header with Student ID Badge */}
          <div className="relative h-40 bg-gradient-to-r from-blue-600 to-emerald-600">
            <div className="absolute -bottom-6 left-8">
              <div className="w-20 h-20 rounded-full bg-white border-4 border-slate-200 flex items-center justify-center shadow-lg">
                <span className="text-4xl">📚</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="px-8 pt-12 pb-8">
            {/* Name and Basic Info */}
            <div className="mb-10">
              <h1 className="text-5xl font-bold text-slate-900 mb-2">{student.name}</h1>
              <p className="text-slate-600">Student ID: <span className="font-semibold text-blue-600">#{student.id.toString().padStart(4, '0')}</span></p>
            </div>

            {/* Info Grid */}
            <div className="space-y-4 mb-10">
              {/* Email */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-br from-blue-50 to-blue-50 border border-blue-100 hover:border-blue-300 transition-smooth">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">✉️</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-600 mb-1">Email Address</p>
                  <a
                    href={`mailto:${student.email}`}
                    className="text-blue-600 hover:text-blue-700 break-all font-medium transition-colors"
                  >
                    {student.email}
                  </a>
                </div>
              </div>

              {/* Company */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-br from-emerald-50 to-emerald-50 border border-emerald-100 hover:border-emerald-300 transition-smooth">
                <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">🏢</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-600 mb-1">Institution</p>
                  <p className="text-slate-900 font-medium">{student.company}</p>
                </div>
              </div>

              {/* Website */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-br from-amber-50 to-amber-50 border border-amber-100 hover:border-amber-300 transition-smooth">
                <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">🌐</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-600 mb-1">Website</p>
                  <a
                    href={`https://${student.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
                  >
                    {student.website}
                  </a>
                </div>
              </div>

              {/* Status */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-br from-green-50 to-green-50 border border-green-100">
                <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">✓</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-600 mb-1">Status</p>
                  <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                    Active Student
                  </span>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-slate-200 my-10"></div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`mailto:${student.email}`}
                className="flex-1 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg transition-all hover:bg-blue-700 active:scale-95 shadow-md text-center"
              >
                Send Email
              </a>
              <a
                href={`https://${student.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-6 py-3 bg-emerald-600 text-white font-semibold rounded-lg transition-all hover:bg-emerald-700 active:scale-95 shadow-md text-center"
              >
                Visit Website
              </a>
            </div>
          </div>
        </div>

        {/* Related Students Section */}
        <div className="mt-16">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Related Students</h2>
            <p className="text-slate-600">Explore other students from the directory</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STUDENTS_DATA.filter(s => s.id !== student.id)
              .slice(0, 3)
              .map((s, index) => (
                <Link
                  key={s.id}
                  to={`/student/${s.id}`}
                  className="group bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-blue-300 animate-slide-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 text-white flex items-center justify-center font-bold text-sm">
                      {s.id}
                    </div>
                    <span className="text-2xl group-hover:scale-110 transition-transform">👤</span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {s.name}
                  </h3>

                  <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                    {s.company}
                  </p>

                  <div className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold group-hover:bg-blue-100 transition-colors">
                    View Profile →
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}
