'use client'
import Link from 'next/link'
import React from 'react'
import courseData from "@/data/musicCousesData.json"
import { BackgroundGradient } from './ui/background-gradient'

export default function FeaturedCourses() {
  interface Course {
    id: number,
    title: string,
    slug: string,
    description: string,
    price: number,
    instructor: string,
    isFeatured: boolean,
  }
  
  const featuredCourses = courseData.courses.filter((course: Course) => course.isFeatured)

  return (
    <div className="relative py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 bg-teal-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-blue-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-purple-500 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enhanced header section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 mb-4">
            <span className="w-2 h-2 bg-teal-400 rounded-full mr-2 animate-pulse"></span>
            <h2 className="text-sm text-teal-400 font-semibold tracking-wider uppercase">
              FEATURED COURSES
            </h2>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-teal-400 mb-6">
            Learn With the Best
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Discover our handpicked selection of premium courses designed to elevate your musical journey
          </p>
          
          {/* Decorative line */}
          <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-blue-500 mx-auto mt-8 rounded-full"></div>
        </div>

        {/* Enhanced courses grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {featuredCourses.map((course: Course, index: number) => (
            <div 
              key={course.id} 
              className="group transform transition-all duration-500 hover:scale-105"
              style={{
                animationDelay: `${index * 200}ms`,
              }}
            >
              <BackgroundGradient className="rounded-3xl max-w-sm mx-auto h-full overflow-hidden">
                <div className="relative p-8 bg-white/5 dark:bg-zinc-900/90 backdrop-blur-sm h-full flex flex-col">
                  {/* Course badge */}
                  <div className="absolute top-4 right-4">
                    <div className="w-3 h-3 bg-teal-400 rounded-full animate-ping"></div>
                    <div className="absolute top-0 right-0 w-3 h-3 bg-teal-400 rounded-full"></div>
                  </div>

                  {/* Price tag */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-teal-500 to-blue-500 text-white">
                      ${course.price}
                    </span>
                  </div>

                  <div className="flex flex-col items-center text-center flex-grow pt-8">
                    {/* Course icon/placeholder */}
                    <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-blue-500 rounded-2xl mb-6 flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
                      </svg>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-teal-300 transition-colors duration-300">
                      {course.title}
                    </h3>
                    
                    <p className="text-gray-400 mb-4 flex-grow text-sm leading-relaxed">
                      {course.description}
                    </p>

                    {/* Instructor info */}
                    <div className="mb-6 p-3 bg-white/5 rounded-xl w-full">
                      <p className="text-xs text-gray-500 mb-1">Instructor</p>
                      <p className="text-sm font-semibold text-teal-300">{course.instructor}</p>
                    </div>

                    {/* Enhanced CTA button */}
                    <Link 
                      href={`/courses/${course.slug}`}
                      className="group/btn relative inline-flex items-center justify-center px-6 py-3 overflow-hidden font-semibold text-white transition-all duration-300 ease-in-out rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 hover:scale-105 hover:shadow-xl hover:shadow-teal-500/25"
                    >
                      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-600 to-teal-500 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></span>
                      <span className="relative flex items-center">
                        Learn More
                        <svg className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                        </svg>
                      </span>
                    </Link>
                  </div>
                </div>
              </BackgroundGradient>
            </div>
          ))}
        </div>

        {/* Enhanced view all button */}
        <div className="text-center">
          <Link 
            href="/courses"
            className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition-all duration-300 ease-in-out bg-transparent border-2 border-white/20 rounded-xl hover:border-teal-400 hover:shadow-lg hover:shadow-teal-400/25 hover:scale-105"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-teal-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></span>
            <span className="relative flex items-center">
              View All Courses
              <span className="ml-2 text-teal-400 group-hover:translate-x-2 transition-transform duration-300">
                →
              </span>
            </span>
          </Link>
        </div>
      </div>
    </div>
  )
}