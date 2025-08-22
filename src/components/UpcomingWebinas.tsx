import Link from 'next/link';
import React from 'react'

export default function UpcomingWebinars() {
  const featuredWebinars = [
    {
      title: 'Understanding Music Theory',
      description:
        'Dive deep into the fundamentals of music theory and enhance your musical skills.',
      slug: 'understanding-music-theory',
      date: 'Dec 15, 2025',
      time: '7:00 PM EST',
      duration: '90 min',
      instructor: 'Dr. Sarah Johnson',
      attendees: 234,
      isFeatured: true,
    },
    {
      title: 'The Art of Songwriting',
      description:
        'Learn the craft of songwriting from experienced musicians and songwriters.',
      slug: 'the-art-of-songwriting',
      date: 'Dec 18, 2025',
      time: '6:30 PM EST',
      duration: '2 hours',
      instructor: 'Mike Chen',
      attendees: 189,
      isFeatured: true,
    },
    {
      title: 'Mastering Your Instrument',
      description:
        'Advanced techniques to master your musical instrument of choice.',
      slug: 'mastering-your-instrument',
      date: 'Dec 22, 2025',
      time: '8:00 PM EST',
      duration: '75 min',
      instructor: 'Elena Rodriguez',
      attendees: 156,
      isFeatured: true,
    },
    {
      title: 'Music Production Essentials',
      description:
        'Get started with music production with this comprehensive overview.',
      slug: 'music-production-essentials',
      date: 'Dec 25, 2025',
      time: '7:30 PM EST',
      duration: '2.5 hours',
      instructor: 'Alex Thompson',
      attendees: 298,
      isFeatured: true,
    },
    {
      title: 'Live Performance Techniques',
      description:
        'Enhance your live performance skills with expert tips and strategies.',
      slug: 'live-performance-techniques',
      date: 'Dec 28, 2025',
      time: '6:00 PM EST',
      duration: '90 min',
      instructor: 'Jordan Williams',
      attendees: 167,
      isFeatured: true,
    },
    {
      title: 'Digital Music Marketing',
      description:
        'Learn how to promote your music effectively in the digital age.',
      slug: 'digital-music-marketing',
      date: 'Jan 2, 2026',
      time: '7:00 PM EST',
      duration: '2 hours',
      instructor: 'Taylor Davis',
      attendees: 203,
      isFeatured: true,
    },
  ];

  return (
    <div className="relative py-24 bg-gradient-to-b from-black via-gray-900 to-gray-800 overflow-hidden">
      {/* Animated background patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-teal-500 to-blue-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/3 right-1/3 w-32 h-32 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full blur-2xl animate-pulse delay-500"></div>
        </div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enhanced header section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/10 to-teal-500/10 border border-purple-500/20 mb-6">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-ping"></div>
              <div className="w-2 h-2 bg-teal-400 rounded-full animate-ping delay-200"></div>
              <div className="w-2 h-2 bg-pink-400 rounded-full animate-ping delay-400"></div>
            </div>
            <h2 className="ml-3 text-sm text-purple-300 font-semibold tracking-wider uppercase">
              FEATURED WEBINARS
            </h2>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-teal-400">
              Enhance Your
            </span>
            <br />
            <span className="text-white">Musical Journey</span>
          </h1>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Join our expert-led webinars and unlock new levels of musical mastery with interactive sessions designed for every skill level
          </p>

          {/* Decorative elements */}
          <div className="flex justify-center space-x-4 mt-8">
            <div className="w-2 h-16 bg-gradient-to-b from-purple-500 to-transparent rounded-full"></div>
            <div className="w-2 h-20 bg-gradient-to-b from-teal-500 to-transparent rounded-full"></div>
            <div className="w-2 h-12 bg-gradient-to-b from-pink-500 to-transparent rounded-full"></div>
          </div>
        </div>

        {/* Enhanced webinars grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-20">
          
          {featuredWebinars.map((webinar, index) => (
            <div 
              key={webinar.slug}
              className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/80 backdrop-blur-lg rounded-3xl p-8 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
              style={{
                animationDelay: `${index * 150}ms`,
              }}
            >
              {/* Live indicator */}
              <div className="absolute top-4 right-4 flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-red-400 font-semibold">LIVE</span>
              </div>

              {/* Webinar icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-teal-500 rounded-2xl mb-6 flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17 10.5V7a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h12a1 1 0 001-1v-3.5l4 4v-11l-4 4z"/>
                </svg>
              </div>

              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors duration-300">
                {webinar.title}
              </h3>
              
              <p className="text-gray-400 mb-6 leading-relaxed">
                {webinar.description}
              </p>

              {/* Webinar details */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-gray-400">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
                    {webinar.date}
                  </div>
                  <span className="text-teal-400 font-semibold">{webinar.time}</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-gray-400">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    {webinar.duration}
                  </div>
                  <div className="flex items-center text-purple-400">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    </svg>
                    {webinar.attendees}
                  </div>
                </div>
              </div>

              {/* Instructor info */}
              <div className="bg-gradient-to-r from-purple-500/10 to-teal-500/10 rounded-xl p-4 mb-6 border border-purple-500/20">
                <p className="text-xs text-gray-400 mb-1">Instructor</p>
                <p className="text-sm font-semibold text-purple-300">{webinar.instructor}</p>
              </div>

              {/* Register button */}
              <Link 
                href={`/webinars/${webinar.slug}`}
                className="group/btn relative w-full inline-flex items-center justify-center px-6 py-3 overflow-hidden font-semibold text-white transition-all duration-300 ease-in-out rounded-xl bg-gradient-to-r from-purple-600 to-teal-600 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/25"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-teal-600 to-purple-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></span>
                <span className="relative flex items-center">
                  Register Now
                  <svg className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                  </svg>
                </span>
              </Link>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-500/0 to-teal-500/0 group-hover:from-purple-500/10 group-hover:to-teal-500/10 transition-all duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Enhanced view all button */}
        <div className="text-center">
          <Link 
            href="/webinars"
            className="group relative inline-flex items-center justify-center px-12 py-5 text-lg font-semibold text-white transition-all duration-500 ease-in-out bg-transparent border-2 border-gray-600 rounded-2xl hover:border-purple-500 hover:shadow-2xl hover:shadow-purple-500/25 hover:scale-105"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-purple-500/10 to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></span>
            <span className="relative flex items-center">
              <svg className="w-6 h-6 mr-3 group-hover:animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
              </svg>
              View All Webinars
              <span className="ml-3 text-purple-400 group-hover:translate-x-2 transition-transform duration-300">
                →
              </span>
            </span>
          </Link>
        </div>
      </div>
    </div>
  )
}