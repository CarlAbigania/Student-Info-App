export default function FooterComponent() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-r from-slate-900 to-slate-800 text-slate-300 py-16 mt-20 border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-sm">SI</span>
              </div>
              <h3 className="text-white font-bold text-xl">StudentInfo</h3>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Comprehensive student management and information system for educational institutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-base">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="/" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm">
                  Home
                </a>
              </li>
              <li>
                <a href="/students" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm">
                  Students
                </a>
              </li>
              <li>
                <a href="/about" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm">
                  About
                </a>
              </li>
              <li>
                <a href="/contact" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-base">Contact</h4>
            <ul className="space-y-3">
              <li className="text-slate-400 text-sm flex items-center gap-2">
                <span>📧</span>
                <span className="font-semibold text-white">Email:</span>
                <a href="mailto:info@studentinfo.edu.ph" className="hover:text-white transition-colors">
                  info@studentinfo.edu.ph
                </a>
              </li>
              <li className="text-slate-400 text-sm flex items-center gap-2">
                <span>📞</span>
                <span className="font-semibold text-white">Phone:</span>
                <span>0994 215 2471</span>
              </li>
              <li className="text-slate-400 text-sm flex items-center gap-2">
                <span>📍</span>
                <span className="font-semibold text-white">Location:</span>
                <span>Pulo Cabuyao Laguna</span>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-base">Legal</h4>
            <ul className="space-y-3">
              <li>
                <a href="/about" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/about" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="/about" className="text-slate-400 hover:text-white transition-colors duration-200 text-sm">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm text-slate-400 text-center md:text-left">
              &copy; {currentYear} StudentInfo. All rights reserved.
            </p>
            <div className="flex gap-8 text-sm">
              <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">
                GitHub
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">
                Facebook
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
