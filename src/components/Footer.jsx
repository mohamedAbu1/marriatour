import React from 'react'
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className='bg-[#1a1a1a] text-gray-300 pt-10 pb-6 px-6'>
      <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8'>
        {/* Logo & Description */}
        <div>
          <h2 className='text-2xl font-bold text-white mb-2'>Marria Tours</h2>
          <p className='text-sm'>
            Discover Egypt through curated experiences, local culture, and unforgettable adventures.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className='text-lg font-semibold text-white mb-3'>Quick Links</h3>
          <ul className='space-y-2 text-sm'>
            <li><a href='/tours' className='hover:text-white'>Our Tours</a></li>
            <li><a href='/about' className='hover:text-white'>About Us</a></li>
            <li><a href='/contact' className='hover:text-white'>Contact</a></li>
            <li><a href='/faq' className='hover:text-white'>FAQ</a></li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h3 className='text-lg font-semibold text-white mb-3'>Contact</h3>
          <p className='text-sm mb-2'>📍 Luxor, Egypt</p>
          <p className='text-sm mb-2'>📞 +20 100 123 4567</p>
          <p className='text-sm mb-4'>📧 info@marriatours.com</p>
          <div className='flex space-x-4'>
            <a href='https://facebook.com' target='_blank' rel='noopener noreferrer'>
              <FaFacebookF className='text-lg hover:text-white' />
            </a>
            <a href='https://instagram.com' target='_blank' rel='noopener noreferrer'>
              <FaInstagram className='text-lg hover:text-white' />
            </a>
            <a href='https://wa.me/201001234567' target='_blank' rel='noopener noreferrer'>
              <FaWhatsapp className='text-lg hover:text-white' />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className='mt-10 border-t border-gray-700 pt-4 text-center text-sm text-gray-500'>
        © {new Date().getFullYear()} Marria Tours. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
