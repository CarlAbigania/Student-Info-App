import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

export default function HeaderComponent() {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isActive = (path) => location.pathname === path

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-100 animate-slide-in-down shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="transition-smooth hover:opacity-80" onClick={() => setMobileMenuOpen(false)}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-sm">SI</span>
            </div>
            <h1 className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent hidden sm:inline">
              StudentInfo
            </h1>
          </div>
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-smooth"
        >
          <div className="w-6 h-6 flex flex-col justify-center items-center">
            <div
              className={`w-5 h-0.5 bg-slate-900 transition-all ${
                mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            ></div>
            <div
              className={`w-5 h-0.5 bg-slate-900 mt-1 transition-all ${
                mobileMenuOpen ? 'opacity-0' : ''
              }`}
            ></div>
            <div
              className={`w-5 h-0.5 bg-slate-900 mt-1 transition-all ${
                mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            ></div>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-1">
          <Link
            to="/"
            className={`px-4 py-2 rounded-lg font-medium transition-smooth ${
              isActive('/')
                ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            Home
          </Link>
          <Link
            to="/students"
            className={`px-4 py-2 rounded-lg font-medium transition-smooth ${
              isActive('/students')
                ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            Students
          </Link>
          <Link
            to="/about"
            className={`px-4 py-2 rounded-lg font-medium transition-smooth ${
              isActive('/about')
                ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            About
          </Link>
          <Link
            to="/contact"
            className={`px-4 py-2 rounded-lg font-medium transition-smooth ${
              isActive('/contact')
                ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            Contact
          </Link>
        </nav>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="md:hidden bg-slate-50 border-t border-slate-200 animate-slide-in-down">
          <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col gap-2">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-2 rounded-lg font-medium transition-smooth ${
                isActive('/')
                  ? 'bg-blue-100 text-blue-600 border-l-4 border-blue-600'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Home
            </Link>
            <Link
              to="/students"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-2 rounded-lg font-medium transition-smooth ${
                isActive('/students')
                  ? 'bg-blue-100 text-blue-600 border-l-4 border-blue-600'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Students
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-2 rounded-lg font-medium transition-smooth ${
                isActive('/about')
                  ? 'bg-blue-100 text-blue-600 border-l-4 border-blue-600'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              About
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-2 rounded-lg font-medium transition-smooth ${
                isActive('/contact')
                  ? 'bg-blue-100 text-blue-600 border-l-4 border-blue-600'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
