import { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl opacity-90">We'd love to hear from you. Get in touch with our team.</p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="animate-slide-in-down">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Get in Touch</h2>

            {/* Contact Details */}
            <div className="space-y-6 mb-12">
              {[
                {
                  icon: '📧',
                  title: 'Email',
                  content: 'info@studentinfo.edu.ph',
                  link: 'mailto:info@studentinfo.edu.ph'
                },
                {
                  icon: '📞',
                  title: 'Phone',
                  content: '0994 215 2471',
                  link: 'tel:09942152471'
                },
                {
                  icon: '📍',
                  title: 'Address',
                  content: 'Pulo Cabuyao Laguna',
                  link: null
                },
                {
                  icon: '🕐',
                  title: 'Business Hours',
                  content: 'Monday - Friday, 9:00 AM - 6:00 PM',
                  link: null
                },
              ].map((item, index) => (
                <div key={index} className="flex gap-4 animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="text-3xl flex-shrink-0">{item.icon}</div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
                    {item.link ? (
                      <a href={item.link} className="text-blue-600 hover:text-blue-700 transition-colors">
                        {item.content}
                      </a>
                    ) : (
                      <p className="text-slate-600">{item.content}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h3 className="font-bold text-slate-900 mb-4">Follow Us</h3>
              <div className="flex gap-4">
                {[
                  { name: 'Facebook', emoji: '👍' },
                  { name: 'Twitter', emoji: '🐦' },
                  { name: 'LinkedIn', emoji: '💼' },
                ].map((social, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-12 h-12 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-xl hover:shadow-lg transition-all duration-300 hover:border-blue-300"
                  >
                    {social.emoji}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-slide-in-up">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Send us a Message</h2>

            {submitted ? (
              <div className="bg-white border border-slate-200 rounded-xl p-8 text-center shadow-sm">
                <div className="text-5xl mb-4">✓</div>
                <h3 className="text-2xl font-bold text-green-700 mb-2">Message Sent!</h3>
                <p className="text-slate-600">Thank you for your message. We'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Your name"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>

                {/* Subject Field */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="How can we help?"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                    placeholder="Tell us more about your inquiry..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg transition-all hover:bg-blue-700 active:scale-95 shadow-md"
                >
                  Send Message
                </button>
              </form>
            )}

            {/* FAQ Note */}
            <div className="mt-8 p-6 bg-white rounded-lg border border-slate-200 shadow-sm">
              <p className="text-sm text-slate-700">
                <span className="font-semibold text-blue-600">💡 Quick Tip:</span> Check our FAQ section or documentation before reaching out. You might find the answer you're looking for!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
