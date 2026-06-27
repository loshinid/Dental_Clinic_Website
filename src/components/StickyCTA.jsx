import { Link } from 'react-router-dom'
import { Calendar, MessageCircle } from 'lucide-react'

const StickyCTA = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/1234567890?text=Hi, I would like to book a dental appointment."
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-all hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      {/* Book Appointment Button */}
      <Link
        to="/appointment"
        className="w-14 h-14 bg-primary-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary-700 transition-all hover:scale-110"
        aria-label="Book Appointment"
      >
        <Calendar className="w-6 h-6" />
      </Link>
    </div>
  )
}

export default StickyCTA
