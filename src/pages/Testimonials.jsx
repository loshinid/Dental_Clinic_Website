import { useState } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote, Calendar, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      location: 'New York, NY',
      rating: 5,
      treatment: 'Dental Implants',
      text: 'I was terrified of getting dental implants, but Dr. Mitchell made the entire process so comfortable. The results are amazing - my implant looks completely natural. I can finally smile with confidence again!',
      date: 'March 2024',
      avatar: 'SJ'
    },
    {
      id: 2,
      name: 'Michael Chen',
      location: 'Brooklyn, NY',
      rating: 5,
      treatment: 'Invisalign',
      text: 'After years of hiding my smile, I decided to get Invisalign. The team at DentalCare was incredibly supportive throughout my 18-month journey. Now I have the perfect smile I always wanted!',
      date: 'February 2024',
      avatar: 'MC'
    },
    {
      id: 3,
      name: 'Emily Davis',
      location: 'Manhattan, NY',
      rating: 5,
      treatment: 'Root Canal',
      text: 'I needed an emergency root canal and was so nervous. The staff was amazing - they explained everything, kept me comfortable, and the procedure was completely painless. Highly recommend!',
      date: 'January 2024',
      avatar: 'ED'
    },
    {
      id: 4,
      name: 'David Wilson',
      location: 'Queens, NY',
      rating: 5,
      treatment: 'Teeth Whitening',
      text: 'The professional whitening treatment exceeded my expectations. My teeth are several shades brighter and the results have lasted much longer than over-the-counter products. Worth every penny!',
      date: 'December 2023',
      avatar: 'DW'
    },
    {
      id: 5,
      name: 'Lisa Thompson',
      location: 'Staten Island, NY',
      rating: 5,
      treatment: 'Porcelain Veneers',
      text: 'Dr. Mitchell transformed my smile with porcelain veneers. The attention to detail and artistry is incredible. I receive compliments on my smile everywhere I go now!',
      date: 'November 2023',
      avatar: 'LT'
    },
    {
      id: 6,
      name: 'James Rodriguez',
      location: 'Bronx, NY',
      rating: 5,
      treatment: 'Teeth Cleaning',
      text: 'Best dental cleaning I\'ve ever had. The hygienist was gentle yet thorough, and the office is so clean and modern. I actually look forward to my check-ups now!',
      date: 'October 2023',
      avatar: 'JR'
    }
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToTestimonial = (index) => {
    setCurrentIndex(index)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Patient Testimonials</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Hear from our satisfied patients about their experience with us
          </p>
        </div>
      </section>

      {/* Featured Testimonial Carousel */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Main Testimonial Card */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
              <div className="flex items-center justify-center mb-6">
                <Quote className="w-12 h-12 text-primary-200" />
              </div>
              
              <div className="text-center mb-8">
                <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-6">
                  "{testimonials[currentIndex].text}"
                </p>
                
                <div className="flex items-center justify-center space-x-1 mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center justify-between pt-6 border-t border-gray-100">
                <div className="flex items-center space-x-4 mb-4 md:mb-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {testimonials[currentIndex].avatar}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {testimonials[currentIndex].name}
                    </h3>
                    <p className="text-gray-600">{testimonials[currentIndex].location}</p>
                    <p className="text-sm text-primary-600 font-medium">
                      {testimonials[currentIndex].treatment}
                    </p>
                  </div>
                </div>
                <div className="text-sm text-gray-500">
                  {testimonials[currentIndex].date}
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-primary-600' : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* All Testimonials Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              All Patient Reviews
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Read what our patients have to say about their experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed line-clamp-4">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                    <p className="text-xs text-primary-600 font-medium">
                      {testimonial.treatment}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <p className="text-5xl font-bold mb-2">10,000+</p>
              <p className="text-primary-100">Happy Patients</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">4.9/5</p>
              <p className="text-primary-100">Average Rating</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">15+</p>
              <p className="text-primary-100">Years Experience</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">98%</p>
              <p className="text-primary-100">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Share Your Experience
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Had a great experience with us? We'd love to hear about it!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/appointment"
              className="inline-flex items-center justify-center space-x-2 bg-primary-600 text-white px-8 py-4 rounded-xl hover:bg-primary-700 transition-all shadow-lg font-semibold text-lg"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Appointment</span>
            </Link>
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center space-x-2 bg-green-500 text-white px-8 py-4 rounded-xl hover:bg-green-600 transition-all shadow-lg font-semibold text-lg"
            >
              <span>Leave a Review</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Testimonials
