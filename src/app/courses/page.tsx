'use client'
import { CardBody, CardContainer, CardItem } from '@/components/ui/3d-card'
import Image from 'next/image'
import React, { useState } from 'react'
import courseData from "@/data/musicCousesData.json"

export default function page() {
    const [searchTerm, setSearchTerm] = useState('')
    const [priceFilter, setPriceFilter] = useState('all')

    // Filter courses based on search and filters
    const filteredCourses = courseData.courses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (course.instructor && course.instructor.toLowerCase().includes(searchTerm.toLowerCase()))

        const matchesPrice = priceFilter === 'all' ||
            (priceFilter === 'free' && course.price === 0) ||
            (priceFilter === 'paid' && course.price > 0) ||
            (priceFilter === 'low' && course.price > 0 && course.price <= 50) ||
            (priceFilter === 'medium' && course.price > 50 && course.price <= 100) ||
            (priceFilter === 'high' && course.price > 100)

        return matchesSearch && matchesPrice
    })

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
            {/* Animated background elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
                <div className="absolute top-3/4 right-20 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-500"></div>
            </div>

            <div className="relative z-10 py-12 pt-36">
                {/* Enhanced header section */}
                <div className="text-center mb-16 px-4">
                    <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/10 to-teal-500/10 border border-purple-500/20 mb-6">
                        <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-purple-400 rounded-full animate-ping"></div>
                            <div className="w-2 h-2 bg-teal-400 rounded-full animate-ping delay-200"></div>
                        </div>
                        <span className="ml-3 text-sm text-purple-300 font-semibold tracking-wider uppercase">
                            MUSIC ACADEMY
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-7xl text-center font-sans font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-teal-300">
                        All Courses
                    </h1>

                    <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-600 to-teal-600 rounded-full text-white font-semibold text-lg mb-8">
                        {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''} available
                    </div>

                    <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
                        Discover your perfect musical journey with our comprehensive collection of expert-led courses
                    </p>
                </div>

                {/* Enhanced filters and search */}
                <div className="max-w-7xl mx-auto px-4 mb-12">
                    <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700/50">
                        {/* Search bar */}
                        <div className="relative mb-6">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                                </svg>
                            </div>
                            <input
                                type="text"
                                placeholder="Search courses, instructors, or topics..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                            />
                        </div>

                        {/* Filter buttons */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                            {/* Price filter */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Price Range</label>
                                <select
                                    value={priceFilter}
                                    onChange={(e) => setPriceFilter(e.target.value)}
                                    title='Price Range'
                                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300"
                                >
                                    <option value="all">All Prices</option>
                                    <option value="free">Free</option>
                                    <option value="low">$1 - $50</option>
                                    <option value="medium">$51 - $100</option>
                                    <option value="high">$100+</option>
                                </select>
                            </div>

                            {/* Clear filters button */}
                            <div className="flex items-end">
                                <button
                                    onClick={() => {
                                        setSearchTerm('')
                                        setPriceFilter('all')
                                    }}
                                    className="w-full px-4 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl hover:from-red-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-300 font-medium"
                                >
                                    Clear Filters
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Enhanced courses grid */}
                <div className="max-w-7xl mx-auto px-4">
                    {filteredCourses.length === 0 ? (
                        <div className="text-center py-20">
                            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-teal-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.708-2.583"></path>
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">No courses found</h3>
                            <p className="text-gray-400 mb-8">Try adjusting your search criteria or filters</p>
                            <button
                                onClick={() => {
                                    setSearchTerm('')
                                    setPriceFilter('all')
                                }}
                                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-teal-600 text-white rounded-xl hover:from-purple-700 hover:to-teal-700 transition-all duration-300 font-medium"
                            >
                                Reset Filters
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
                            {filteredCourses.map((course, index) => (
                                <CardContainer key={course.id} className="inter-var">
                                    <CardBody className="bg-gray-50 relative group/card dark:hover:shadow-2xl dark:hover:shadow-purple-500/[0.1] dark:bg-gray-900/50 dark:border-gray-700/50 border-black/[0.1] w-auto sm:w-[400px] h-auto rounded-2xl p-6 border backdrop-blur-sm">
                                        {/* Course badge */}
                                        <div className="absolute top-4 right-4 flex items-center space-x-2">
                                            {course.isFeatured && (
                                                <span className="px-3 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold rounded-full">
                                                    FEATURED
                                                </span>
                                            )}
                                            {course.price === 0 && (
                                                <span className="px-3 py-1 bg-gradient-to-r from-green-500 to-teal-500 text-white text-xs font-bold rounded-full">
                                                    FREE
                                                </span>
                                            )}
                                        </div>

                                        <CardItem
                                            translateZ="50"
                                            className="text-xl font-bold text-neutral-600 dark:text-white mb-2"
                                        >
                                            {course.title}
                                        </CardItem>

                                        {/* Instructor info */}
                                        {course.instructor && (
                                            <CardItem
                                                translateZ="40"
                                                className="text-sm text-purple-400 mb-3 flex items-center"
                                            >
                                                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                                                </svg>
                                                {course.instructor}
                                            </CardItem>
                                        )}

                                        <CardItem
                                            as="p"
                                            translateZ="60"
                                            className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300 mb-4 leading-relaxed"
                                        >
                                            {course.description}
                                        </CardItem>

                                        <CardItem translateZ="100" className="w-full mb-6">
                                            <Image
                                                src={course.image}
                                                height="300"
                                                width="400"
                                                className="h-48 w-full object-cover rounded-xl group-hover/card:shadow-xl transition-all duration-300"
                                                alt={course.title}
                                            />
                                        </CardItem>

                                        {/* Price and rating */}
                                        <div className="flex justify-between items-center mb-6">
                                            <CardItem translateZ={20} className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-teal-400">
                                                {course.price === 0 ? 'Free' : `$${course.price}`}
                                            </CardItem>
                                            <CardItem translateZ={20} className="flex items-center text-yellow-400">
                                                {[...Array(5)].map((_, i) => (
                                                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                                    </svg>
                                                ))}
                                                <span className="ml-2 text-gray-400 text-sm">(4.8)</span>
                                            </CardItem>
                                        </div>

                                        {/* Enhanced action buttons */}
                                        <div className="flex justify-between items-center gap-4">
                                            <CardItem
                                                translateZ={20}
                                                as="button"
                                                className="flex-1 px-4 py-3 rounded-xl text-sm font-medium text-purple-400 border border-purple-400/30 hover:bg-purple-400/10 transition-all duration-300 flex items-center justify-center group/preview"
                                            >
                                                <svg className="w-4 h-4 mr-2 group-hover/preview:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.01M15 10h1.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                                </svg>
                                                Preview
                                            </CardItem>
                                            <CardItem
                                                translateZ={20}
                                                as="button"
                                                className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-teal-600 hover:from-purple-700 hover:to-teal-700 text-white text-sm font-bold transition-all duration-300 flex items-center justify-center group/enroll shadow-lg"
                                            >
                                                <svg className="w-4 h-4 mr-2 group-hover/enroll:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                                                </svg>
                                                Enroll Now
                                            </CardItem>
                                        </div>

                                        {/* Hover glow effect */}
                                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/0 to-teal-500/0 group-hover/card:from-purple-500/5 group-hover/card:to-teal-500/5 transition-all duration-500 pointer-events-none"></div>
                                    </CardBody>
                                </CardContainer>
                            ))}
                        </div>
                    )}
                </div>

                {/* Load more button (if needed) */}
                {filteredCourses.length > 0 && (
                    <div className="text-center mt-16">
                        <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-teal-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
                            Load More Courses
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}