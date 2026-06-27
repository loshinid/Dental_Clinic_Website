# Premium Dental Clinic Website

A modern, conversion-focused dental clinic website built with React, Vite, and TailwindCSS. Designed to attract patients and increase appointment bookings with a clean, trustworthy, and professional healthcare aesthetic.

## 🎨 Features

- **Home Page**: Hero section, services preview, testimonials, before/after gallery, and CTA banners
- **Doctor Profile Page**: Professional doctor profile with qualifications, experience, and philosophy
- **Services Page**: Comprehensive dental services with detailed cards and pricing
- **Before & After Gallery**: Interactive gallery with category filters and transformation showcases
- **Appointment Booking**: User-friendly booking form with WhatsApp integration
- **FAQ Section**: Accordion-style FAQ with common patient questions
- **Testimonials Page**: Carousel-style patient reviews with ratings
- **Contact Page**: Google Maps integration, contact form, and working hours

## 🚀 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Lucide React** - Icon library

## 📦 Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

## 🎯 Design Highlights

- **Color Scheme**: Clean white + light blue medical theme
- **Typography**: Modern, professional font stack
- **Responsive**: Mobile-first design that works on all devices
- **Animations**: Subtle, smooth animations for enhanced UX
- **Conversion Focus**: Sticky CTA buttons, WhatsApp integration, clear call-to-actions

## 📱 Pages Overview

### Home Page
- Hero section with "Your Smile, Our Priority" tagline
- Dual CTA buttons (Book Appointment + Call Now)
- Services preview with icons
- Why Choose Us section with trust badges
- Testimonials preview
- Before & After gallery preview
- Contact CTA banner

### Doctor Profile Page
- Professional photo section
- Qualifications and certifications
- Biography and experience
- Achievements timeline
- Personal philosophy in patient care

### Services Page
- 6 dental services with detailed cards:
  - Teeth Cleaning
  - Root Canal Treatment
  - Dental Implants
  - Braces & Aligners
  - Whitening
  - Cosmetic Dentistry
- Pricing and duration information
- Book service CTAs

### Before & After Gallery
- Grid layout with before/after comparison
- Category filters (Whitening, Braces, Implants, Cosmetic)
- Patient transformation stories
- Treatment details and duration

### Appointment Booking
- Simple booking form with:
  - Name, Phone, Email
  - Service selection
  - Preferred date/time
  - Additional message
- WhatsApp booking integration
- Working hours information
- Form validation

### FAQ Section
- 8 common patient questions:
  - Pain during treatment
  - Cost ranges
  - Recovery time
  - Safety & hygiene
  - Visit frequency
  - Insurance acceptance
  - Emergency procedures
  - Cosmetic procedure coverage

### Testimonials Page
- Featured testimonial carousel
- All patient reviews grid
- Star ratings
- Patient location and treatment info
- Statistics section (10,000+ patients, 4.9 rating)

### Contact Page
- Google Maps embed
- Address, phone, email
- Working hours
- Quick contact form
- Emergency contact banner

## 🔧 Customization

### Updating Contact Information
Edit the following files to update your clinic's details:
- `src/components/Footer.jsx` - Footer contact info
- `src/components/Header.jsx` - Phone number in header
- `src/pages/Contact.jsx` - Contact page details
- `src/pages/AppointmentBooking.jsx` - Booking form phone

### Updating Doctor Information
Edit `src/pages/DoctorProfile.jsx` to update:
- Doctor's name and qualifications
- Biography and philosophy
- Certifications and achievements

### Updating Services
Edit `src/pages/Services.jsx` to modify:
- Service descriptions
- Pricing information
- Treatment details

### WhatsApp Integration
Update the WhatsApp number in:
- `src/components/StickyCTA.jsx`
- `src/pages/AppointmentBooking.jsx`
- `src/pages/FAQ.jsx`

Replace `1234567890` with your actual WhatsApp number.

## 🌐 Deployment

### Vercel
1. Push your code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Netlify
1. Run `npm run build`
2. Drag and drop the `dist` folder to Netlify

### Other Platforms
The build output in the `dist` folder can be deployed to any static hosting service.

## 📝 License

This project is open source and available for customization.

## 🤝 Support

For questions or support, please contact the development team.
