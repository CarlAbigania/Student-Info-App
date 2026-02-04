import StudentComponent from '../components/StudentComponent'

export default function HomePage() {
  const sampleStudents = [
    { id: 1, name: 'Maria Santos', course: 'Computer Science', year: '3rd Year' },
    { id: 2, name: 'Juan Reyes', course: 'Information Technology', year: '2nd Year' },
    { id: 3, name: 'Rosa Garcia', course: 'Software Engineering', year: '4th Year' },
  ]

  const handleStudentToggle = () => {
    console.log('Student status toggled')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-emerald-600/5 to-blue-600/10 opacity-50"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div>
              <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight animate-slide-in-down">
                Student Management
                <span className="block bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">Made Simple</span>
              </h2>
              <p className="text-lg text-slate-600 mb-8 animate-slide-in-up">
                Effortlessly manage and organize student information in one clean, intuitive interface. Designed for modern educational institutions.
              </p>
              <div className="flex gap-4 flex-wrap animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
                <a
                  href="/students"
                  className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg transition-all hover:bg-blue-700 active:scale-95 shadow-lg hover:shadow-xl"
                >
                  View All Students
                </a>
                <a
                  href="#featured"
                  className="px-8 py-3 bg-slate-100 text-slate-900 font-semibold rounded-lg transition-all hover:bg-slate-200 border border-slate-200 hover:border-slate-300"
                >
                  Learn More
                </a>
              </div>
            </div>

            {/* Hero Image/Illustration */}
            <div className="relative h-96 lg:h-full flex items-center justify-center animate-scale-in" style={{ animationDelay: '0.3s' }}>
              <div className="relative w-full h-full max-w-md">
                {/* Floating Cards Background */}
                <div className="absolute top-0 right-0 w-32 h-40 bg-gradient-to-br from-blue-400 to-blue-500 rounded-2xl shadow-lg transform rotate-12 opacity-20"></div>
                <div className="absolute bottom-10 left-0 w-40 h-32 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-2xl shadow-lg transform -rotate-12 opacity-20"></div>
                
                {/* Main Illustration Box */}
                <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-slate-200 h-full flex flex-col items-center justify-center">
                  {/* Top decoration */}
                  <div className="absolute top-6 left-6 right-6 flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  </div>

                  {/* Main Content */}
                  <div className="text-center mt-8">
                    <div className="text-7xl mb-6 animate-bounce" style={{ animationDuration: '2s' }}>
                      📚
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Your Student Hub</h3>
                    <p className="text-slate-600 text-sm mb-6">Manage all student information in one secure platform</p>
                    
                    {/* Feature Pills */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                        <span className="text-xl">✓</span>
                        <span className="text-sm text-slate-700 font-medium">Quick Access to All Records</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-lg">
                        <span className="text-xl">✓</span>
                        <span className="text-sm text-slate-700 font-medium">Real-time Student Directory</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg">
                        <span className="text-xl">✓</span>
                        <span className="text-sm text-slate-700 font-medium">Organized & Searchable</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative element */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-30"></div>
        </div>
      </div>

      {/* Featured Students Section */}
      <div id="featured" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3 animate-slide-in-up">
            Featured Students
          </h3>
          <p className="text-slate-600 animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
            Meet some of our top performing students
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 via-emerald-500 to-blue-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleStudents.map((student, index) => (
            <div
              key={student.id}
              style={{ animationDelay: `${index * 0.1}s` }}
              className="animate-scale-in"
            >
              <StudentComponent
                name={student.name}
                course={student.course}
                year={student.year}
                onToggle={handleStudentToggle}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-blue-50 to-emerald-50 border-t border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: '500+', label: 'Students', color: 'from-blue-500 to-blue-600' },
              { number: '50+', label: 'Courses', color: 'from-emerald-500 to-emerald-600' },
              { number: '100%', label: 'Satisfaction', color: 'from-amber-500 to-amber-600' },
            ].map((stat, index) => (
              <div key={index} className="text-center animate-slide-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className={`inline-block bg-gradient-to-br ${stat.color} text-white rounded-full w-16 h-16 flex items-center justify-center mb-4 shadow-lg`}>
                  <span className="text-2xl font-bold">{stat.number.charAt(0)}</span>
                </div>
                <p className="text-4xl font-bold text-slate-900 mb-2">{stat.number}</p>
                <p className="text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
