import { Link } from 'react-router-dom'
import { Calendar, ArrowRight, Sparkles, Shield, Wrench, Smile, Gem, Clock } from 'lucide-react'

const Services = () => {
  const services = [
    {
      name: 'Teeth Cleaning',
      icon: Sparkles,
      description: 'Professional dental cleaning to remove plaque, tartar, and stains for a brighter, healthier smile.',
      details: ['Deep cleaning', 'Polishing', 'Fluoride treatment', 'Oral hygiene education'],
      duration: '30-45 mins',
      price: 'From $75'
    },
    {
      name: 'Root Canal Treatment',
      icon: Wrench,
      description: 'Pain-free root canal therapy to save infected teeth and restore your dental health.',
      details: ['Painless procedure', 'Same-day treatment', 'Crown restoration', 'Follow-up care'],
      duration: '60-90 mins',
      price: 'From $500'
    },
    {
      name: 'Dental Implants',
      icon: Shield,
      description: 'Permanent tooth replacement solutions that look and function like natural teeth.',
      details: ['Titanium implants', 'Natural appearance', 'Long-lasting solution', 'Bone preservation'],
      duration: 'Multiple visits',
      price: 'From $1,500'
    },
    {
      name: 'Braces & Aligners',
      icon: Smile,
      description: 'Orthodontic treatments to straighten teeth and correct bite issues for a perfect smile.',
      details: ['Traditional braces', 'Clear aligners', 'Invisalign', 'Retainers'],
      duration: '12-24 months',
      price: 'From $3,000'
    },
    {
      name: 'Teeth Whitening',
      icon: Gem,
      description: 'Professional teeth whitening treatments for a dramatically brighter smile.',
      details: ['In-office whitening', 'Take-home kits', 'Safe for enamel', 'Long-lasting results'],
      duration: '60 mins',
      price: 'From $199'
    },
    {
      name: 'Cosmetic Dentistry',
      icon: Sparkles,
      description: 'Enhance your smile with veneers, bonding, and other aesthetic dental procedures.',
      details: ['Porcelain veneers', 'Dental bonding', 'Smile makeover', 'Gum contouring'],
      duration: 'Varies',
      price: 'From $500'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Dental Services</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Comprehensive dental care solutions tailored to your unique needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                <div className="p-8">
                  <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-200 transition-colors">
                    <service.icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.name}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4 text-primary-600" />
                      <span>Duration: {service.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span className="font-semibold text-primary-600">{service.price}</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-4 mb-6">
                    <p className="text-sm font-semibold text-gray-900 mb-2">Includes:</p>
                    <ul className="space-y-1">
                      {service.details.map((detail, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-start">
                          <span className="w-1.5 h-1.5 bg-primary-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/appointment"
                    className="inline-flex items-center space-x-2 text-primary-600 font-semibold group-hover:text-primary-700 transition-colors"
                  >
                    <span>Book This Service</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the difference with our patient-centered approach
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gradient-to-br from-primary-50 to-white rounded-2xl">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Safe & Hygienic</h3>
              <p className="text-gray-600">Strict sterilization protocols and safety measures for every procedure</p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-primary-50 to-white rounded-2xl">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Advanced Technology</h3>
              <p className="text-gray-600">State-of-the-art equipment for precise and comfortable treatments</p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-primary-50 to-white rounded-2xl">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Flexible Scheduling</h3>
              <p className="text-gray-600">Evening and weekend appointments to fit your busy schedule</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Smile?
          </h2>
          <p className="text-lg text-primary-100 mb-8 max-w-2xl mx-auto">
            Schedule your appointment today and take the first step towards better dental health
          </p>
          <Link
            to="/appointment"
            className="inline-flex items-center justify-center space-x-2 bg-white text-primary-600 px-8 py-4 rounded-xl hover:bg-gray-50 transition-all shadow-lg font-semibold text-lg"
          >
            <Calendar className="w-5 h-5" />
            <span>Book Appointment</span>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Services
