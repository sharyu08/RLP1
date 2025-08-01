import React from 'react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#8B0000' }} className="text-white py-8 mt-12">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8 text-sm">
        
        <div>
          <h4 className="font-semibold text-lg mb-2">Bistro</h4>
          <p>Your taste, our passion. Serving you freshness every day.</p>
        </div>

        <div>
          <h4 className="font-semibold text-lg mb-2">Quick Links</h4>
          <ul className="space-y-1">
            <li><a href="#home" className="hover:text-yellow-400">Home</a></li>
            <li><a href="#about" className="hover:text-yellow-400">About</a></li>
            <li><a href="#menu" className="hover:text-yellow-400">Menu</a></li>
            <li><a href="#contact" className="hover:text-yellow-400">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-lg mb-2">Get in Touch</h4>
          <p>Email: hello@bistro.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Location: Nagpur, Maharashtra</p>
        </div>
      </div>

      <div className="text-center text-xs mt-6 border-t border-red-800 pt-4">
        © {new Date().getFullYear()} Bistro. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
