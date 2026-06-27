import { Award, GraduationCap, Heart, Stethoscope, Calendar, Phone, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

const DoctorProfile = () => {
  const certifications = [
    'Board Certified Dentist',
    'DDS - Harvard Dental School',
    'Advanced Implantology Certification',
    'Cosmetic Dentistry Specialist',
    'Invisalign Preferred Provider'
  ]

  const achievements = [
    { year: '2023', title: 'Top Dentist Award', description: 'Recognized as one of the top 10 dentists in the region' },
    { year: '2022', title: 'Patient Choice Award', description: 'Highest patient satisfaction rating' },
    { year: '2021', title: 'Research Excellence', description: 'Published groundbreaking research in dental implants' },
    { year: '2020', title: 'Community Service', description: 'Free dental care for underserved communities' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                <Stethoscope className="w-4 h-4" />
                <span>Meet Our Expert</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Dr. Sarah Mitchell
              </h1>
              <p className="text-xl text-primary-100">
                DDS, Board Certified Dentist
              </p>
              <p className="text-lg text-primary-100 leading-relaxed">
                With over 15 years of experience in cosmetic and restorative dentistry, 
                Dr. Mitchell is dedicated to providing exceptional dental care with a gentle touch.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  to="/appointment"
                  className="inline-flex items-center space-x-2 bg-white text-primary-600 px-6 py-3 rounded-xl hover:bg-gray-50 transition-all shadow-lg font-semibold"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book Consultation</span>
                </Link>
                <a
                  href="tel:+1234567890"
                  className="inline-flex items-center space-x-2 bg-primary-800 text-white px-6 py-3 rounded-xl hover:bg-primary-900 transition-all border-2 border-primary-400 font-semibold"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="relative w-full h-96 bg-gradient-to-br from-primary-400 to-primary-500 rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-32 h-32 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                      <Stethoscope className="w-16 h-16" />
                    </div>
                    <p className="text-2xl font-semibold">Dr. Sarah Mitchell</p>
                    <p className="text-primary-100">Professional Photo</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Biography Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">About Dr. Mitchell</h2>
                <div className="prose prose-lg text-gray-600 leading-relaxed space-y-4">
                  <p>
                    Dr. Sarah Mitchell graduated with honors from Harvard Dental School and has been 
                    practicing dentistry for over 15 years. Her passion for dentistry stems from a desire 
                    to help people achieve confidence through beautiful, healthy smiles.
                  </p>
                  <p>
                    Specializing in cosmetic dentistry, dental implants, and restorative procedures, 
                    Dr. Mitchell combines artistry with advanced dental techniques to deliver 
                    exceptional results. She stays at the forefront of dental technology through 
                    continuous education and training.
                  </p>
                  <p>
                    Patients appreciate her gentle approach, clear communication, and dedication to 
                    making every visit comfortable. Dr. Mitchell believes in building lasting 
                    relationships with her patients based on trust and exceptional care.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <Heart className="w-6 h-6 text-primary-600 mr-3" />
                  Philosophy of Care
                </h3>
                <div className="bg-gradient-to-br from-primary-50 to-white p-8 rounded-2xl border border-primary-100">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    "Every patient deserves personalized care that addresses their unique needs and goals. 
                    I believe in educating my patients about their oral health and involving them in the 
                    decision-making process. My goal is to create a comfortable, anxiety-free environment 
                    where patients feel valued and cared for. A healthy smile is not just about aesthetics—it's 
                    about overall health and confidence."
                  </p>
                  <p className="mt-4 text-primary-600 font-semibold">— Dr. Sarah Mitchell</p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              {/* Quick Info */}
              <div className="bg-gray-50 p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Info</h3>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <GraduationCap className="w-5 h-5 text-primary-600" />
                    <span className="text-gray-700">DDS, Harvard Dental School</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Award className="w-5 h-5 text-primary-600" />
                    <span className="text-gray-700">15+ Years Experience</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Stethoscope className="w-5 h-5 text-primary-600" />
                    <span className="text-gray-700">Board Certified</span>
                  </li>
                </ul>
              </div>

              {/* Certifications */}
              <div className="bg-gray-50 p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Certifications</h3>
                <ul className="space-y-2">
                  {certifications.map((cert, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700 text-sm">{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div className="bg-primary-600 p-6 rounded-2xl text-white">
                <h3 className="text-xl font-bold mb-4">Get in Touch</h3>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <Phone className="w-5 h-5" />
                    <a href="tel:+1234567890" className="hover:text-primary-200 transition-colors">
                      +1 (234) 567-890
                    </a>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Mail className="w-5 h-5" />
                    <a href="mailto:drsmith@dentalcare.com" className="hover:text-primary-200 transition-colors">
                      drsmith@dentalcare.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Achievements & Milestones</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Recognizing excellence in dental care and community service
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-3xl font-bold text-primary-600 mb-2">{achievement.year}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{achievement.title}</h3>
                <p className="text-gray-600 text-sm">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Meet Dr. Mitchell?
          </h2>
          <p className="text-lg text-primary-100 mb-8 max-w-2xl mx-auto">
            Schedule your consultation today and experience exceptional dental care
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

export default DoctorProfile
