import { useState } from 'react'
import { ChevronDown, ChevronUp, Calendar, Phone, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'Is dental treatment painful?',
      answer: 'Modern dentistry has advanced significantly, and most treatments are now virtually painless. We use local anesthesia and sedation options to ensure your comfort. Our team is trained in gentle techniques, and we prioritize making your experience as comfortable as possible. Many patients are surprised at how painless their procedures actually are.'
    },
    {
      question: 'What is the cost range for dental treatments?',
      answer: 'Treatment costs vary depending on the procedure and complexity. Here are some general ranges: Teeth Cleaning ($75-$150), Root Canal ($500-$1,500), Dental Implants ($1,500-$3,000 per implant), Braces ($3,000-$7,000), Teeth Whitening ($199-$500). We offer flexible payment plans and accept most insurance plans. During your consultation, we\'ll provide a detailed treatment plan with transparent pricing.'
    },
    {
      question: 'How long is the recovery time after dental procedures?',
      answer: 'Recovery time varies by procedure: Teeth Cleaning - No recovery needed, same day normal activities. Root Canal - 1-3 days of mild sensitivity. Dental Implants - 3-6 months for full integration, but normal activities within a few days. Braces - Ongoing treatment, no recovery period. Teeth Whitening - No recovery, immediate results. We provide detailed aftercare instructions for every procedure.'
    },
    {
      question: 'What safety and hygiene measures do you follow?',
      answer: 'We follow strict sterilization protocols exceeding CDC and ADA guidelines. All instruments are autoclave-sterilized, and we use disposable items whenever possible. Our treatment rooms are thoroughly sanitized between patients. Our team wears appropriate PPE, and we regularly update our safety protocols. We also use advanced water filtration systems to ensure the highest standards of cleanliness and safety.'
    },
    {
      question: 'How often should I visit the dentist?',
      answer: 'The American Dental Association recommends visiting the dentist at least twice a year for regular check-ups and cleanings. However, if you have specific dental issues, gum disease, or are undergoing orthodontic treatment, more frequent visits may be necessary. Regular visits help prevent problems before they become serious and are more cost-effective than treating advanced issues.'
    },
    {
      question: 'Do you accept dental insurance?',
      answer: 'Yes, we accept most major dental insurance plans including Delta Dental, Cigna, Aetna, MetLife, and many others. Our team will help you understand your coverage and maximize your benefits. We also offer flexible payment plans and financing options for treatments not fully covered by insurance. Contact us to verify your specific plan coverage.'
    },
    {
      question: 'What should I do in a dental emergency?',
      answer: 'For dental emergencies, call us immediately at +1 (234) 567-890. We reserve time for emergency appointments and will do our best to see you the same day. Common emergencies include severe tooth pain, knocked-out teeth, broken teeth, or lost fillings. For knocked-out teeth, keep the tooth moist (in milk or saliva) and visit us within 30 minutes for the best chance of saving the tooth.'
    },
    {
      question: 'Are cosmetic dental procedures covered by insurance?',
      answer: 'Most cosmetic procedures like teeth whitening, veneers, and cosmetic bonding are considered elective and not typically covered by insurance. However, some procedures that have both cosmetic and restorative benefits may be partially covered. We recommend checking with your insurance provider and scheduling a consultation to discuss your options and financing alternatives.'
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Find answers to common questions about dental treatments and our services
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none"
                >
                  <span className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </span>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-primary-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-primary-600 flex-shrink-0" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-5">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Still Have Questions?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our team is here to help. Reach out to us and we'll be happy to assist you.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gradient-to-br from-primary-50 to-white rounded-2xl">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Call Us</h3>
              <p className="text-gray-600 mb-4">Speak directly with our team</p>
              <a
                href="tel:+1234567890"
                className="text-primary-600 font-semibold hover:text-primary-700 transition-colors"
              >
                +1 (234) 567-890
              </a>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-primary-50 to-white rounded-2xl">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">WhatsApp</h3>
              <p className="text-gray-600 mb-4">Quick responses via chat</p>
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-600 font-semibold hover:text-green-700 transition-colors"
              >
                Chat Now
              </a>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-primary-50 to-white rounded-2xl">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Visit Us</h3>
              <p className="text-gray-600 mb-4">Schedule a consultation</p>
              <Link
                to="/appointment"
                className="text-primary-600 font-semibold hover:text-primary-700 transition-colors"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-primary-100 mb-8 max-w-2xl mx-auto">
            Book your appointment today and let us take care of your dental needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/appointment"
              className="inline-flex items-center justify-center space-x-2 bg-white text-primary-600 px-8 py-4 rounded-xl hover:bg-gray-50 transition-all shadow-lg font-semibold text-lg"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Appointment</span>
            </Link>
            <a
              href="tel:+1234567890"
              className="inline-flex items-center justify-center space-x-2 bg-primary-800 text-white px-8 py-4 rounded-xl hover:bg-primary-900 transition-all border-2 border-primary-400 font-semibold text-lg"
            >
              <Phone className="w-5 h-5" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FAQ
