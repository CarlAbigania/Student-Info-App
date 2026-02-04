export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">About StudentInfo</h1>
          <p className="text-xl opacity-90">Learn about our mission to simplify student management</p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-5xl mx-auto px-6 py-16">
        {/* Introduction */}
        <div className="mb-16 animate-slide-in-down">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Mission</h2>
          <p className="text-lg text-slate-700 leading-relaxed mb-4">
            StudentInfo was created with a simple mission: to make student information management easy, accessible, and efficient for educational institutions of all sizes. We believe that with the right tools, schools can focus on what matters most—providing excellent education.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            Our platform brings together student data, institutional information, and intuitive design to create a seamless experience for administrators, educators, and students alike.
          </p>
        </div>

        {/* Features */}
        <div className="mb-16 animate-slide-in-up">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: '🎯',
                title: 'User-Centric Design',
                description: 'Intuitive interface designed with users in mind. No complicated workflows, just straightforward tools.'
              },
              {
                icon: '⚡',
                title: 'Lightning Fast',
                description: 'Built with modern technology for speed and performance. Access student data in seconds.'
              },
              {
                icon: '🔒',
                title: 'Secure & Reliable',
                description: 'Your data is safe with us. Enterprise-grade security to protect sensitive information.'
              },
              {
                icon: '📱',
                title: 'Mobile Friendly',
                description: 'Access student information on any device. Fully responsive design for on-the-go management.'
              },
              {
                icon: '🔍',
                title: 'Powerful Search',
                description: 'Find any student instantly with advanced search and filtering capabilities.'
              },
              {
                icon: '🌟',
                title: 'Always Improving',
                description: 'We continuously update and improve based on user feedback and needs.'
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16 animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Our Team</h2>
          <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
            <p className="text-lg text-slate-700 leading-relaxed mb-8">
              StudentInfo is built by a dedicated team of developers, designers, and educators passionate about improving the educational experience. We understand the challenges schools face and are committed to providing solutions that make a real difference.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { role: 'Development', emoji: '💻', description: 'Building robust and scalable technology' },
                { role: 'Design', emoji: '🎨', description: 'Creating beautiful and intuitive interfaces' },
                { role: 'Support', emoji: '🤝', description: 'Ensuring you get the best experience' },
              ].map((item, index) => (
                <div key={index} className="text-center p-4">
                  <div className="text-4xl mb-3">{item.emoji}</div>
                  <h3 className="font-bold text-slate-900 mb-2">{item.role}</h3>
                  <p className="text-slate-600 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="animate-slide-in-up" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Our Values</h2>
          <div className="space-y-4">
            {[
              { label: 'Simplicity', description: 'We believe in making things simple without sacrificing power.' },
              { label: 'Reliability', description: 'Your data matters. We ensure 99.9% uptime and data integrity.' },
              { label: 'Innovation', description: 'We stay ahead of the curve with cutting-edge technology.' },
              { label: 'User Focus', description: 'Every feature is designed with our users in mind.' },
            ].map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 border-l-4 border-blue-600 shadow-sm hover:shadow-md transition-all"
              >
                <h3 className="text-xl font-bold text-slate-900 mb-2">{value.label}</h3>
                <p className="text-slate-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center bg-white rounded-2xl p-12 border border-slate-200 shadow-sm animate-slide-in-up" style={{ animationDelay: '0.4s' }}>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-slate-600 mb-8">Join hundreds of institutions already using StudentInfo to streamline their operations.</p>
          <a
            href="/students"
            className="inline-block px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg transition-all hover:bg-blue-700 active:scale-95"
          >
            Explore Now
          </a>
        </div>
      </div>
    </div>
  )
}
