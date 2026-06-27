import { useState } from 'react'
import { Calendar, ArrowRight, Filter } from 'lucide-react'
import { Link } from 'react-router-dom'

const BeforeAfterGallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Whitening', 'Braces', 'Implants', 'Cosmetic']

  const transformations = [
    {
      id: 1,
      category: 'Whitening',
      patient: 'John D.',
      before: 'Severe discoloration from coffee and tea staining',
      after: 'Bright white smile achieved with professional whitening',
      treatment: 'Professional Teeth Whitening',
      duration: '1 session',
      icon: '✨'
    },
    {
      id: 2,
      category: 'Braces',
      patient: 'Sarah M.',
      before: 'Crowded and misaligned teeth affecting bite',
      after: 'Perfectly aligned smile with clear aligners',
      treatment: 'Invisalign Treatment',
      duration: '18 months',
      icon: '😊'
    },
    {
      id: 3,
      category: 'Implants',
      patient: 'Michael R.',
      before: 'Missing front tooth affecting confidence',
      after: 'Natural-looking dental implant restoration',
      treatment: 'Dental Implant',
      duration: '3 months',
      icon: '⚙️'
    },
    {
      id: 4,
      category: 'Cosmetic',
      patient: 'Emily K.',
      before: 'Chipped and uneven front teeth',
      after: 'Perfect smile with porcelain veneers',
      treatment: 'Porcelain Veneers',
      duration: '2 weeks',
      icon: '💎'
    },
    {
      id: 5,
      category: 'Whitening',
      patient: 'David L.',
      before: 'Yellow stained teeth from aging',
      after: 'Dramatically brighter smile',
      treatment: 'Zoom Whitening',
      duration: '1 hour',
      icon: '✨'
    },
    {
      id: 6,
      category: 'Implants',
      patient: 'Lisa P.',
      before: 'Multiple missing teeth',
      after: 'Full smile restoration with implants',
      treatment: 'Multiple Implants',
      duration: '6 months',
      icon: '⚙️'
    }
  ]

  const filteredTransformations = selectedCategory === 'All' 
    ? transformations 
    : transformations.filter(t => t.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Before & After Gallery</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            See the amazing transformations our patients have achieved with our dental treatments
          </p>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-gray-600 flex-shrink-0" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTransformations.map((transformation) => (
              <div
                key={transformation.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                {/* Before/After Comparison */}
                <div className="relative">
                  <div className="grid grid-cols-2">
                    {/* Before */}
                    <div className="relative h-64 bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center p-4">
                      <div className="text-center">
                        <span className="text-4xl mb-2 block">😕</span>
                        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                          Before
                        </span>
                        <p className="text-sm text-gray-700 font-medium mt-2">{transformation.before}</p>
                      </div>
                    </div>
                    {/* After */}
                    <div className="relative h-64 bg-gradient-to-br from-primary-200 to-primary-300 flex items-center justify-center p-4">
                      <div className="text-center">
                        <span className="text-4xl mb-2 block">😊</span>
                        <span className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                          After
                        </span>
                        <p className="text-sm text-gray-700 font-medium mt-2">{transformation.after}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
                      {transformation.category}
                    </span>
                    <span className="text-2xl">{transformation.icon}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{transformation.treatment}</h3>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span className="font-medium">Patient:</span>
                      <span>{transformation.patient}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span className="font-medium">Duration:</span>
                      <span>{transformation.duration}</span>
                    </div>
                  </div>

                  <Link
                    to="/appointment"
                    className="inline-flex items-center space-x-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors"
                  >
                    <span>Get Similar Results</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredTransformations.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No transformations found for this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Want Similar Results?
          </h2>
          <p className="text-lg text-primary-100 mb-8 max-w-2xl mx-auto">
            Schedule a consultation today and let us create your perfect smile transformation
          </p>
          <Link
            to="/appointment"
            className="inline-flex items-center justify-center space-x-2 bg-white text-primary-600 px-8 py-4 rounded-xl hover:bg-gray-50 transition-all shadow-lg font-semibold text-lg"
          >
            <Calendar className="w-5 h-5" />
            <span>Book Consultation</span>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default BeforeAfterGallery
