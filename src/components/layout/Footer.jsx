import Link from 'next/link';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  const footerLinks = {
    'JUMIA SHOP': [
      { label: 'About Us', href: '/about' },
      { label: 'Terms & Conditions', href: '/terms' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Jumia Express', href: '/express' },
      { label: 'Brand Directory', href: '/brands' },
    ],
    'SHOP': [
      { label: 'Phones & Tablets', href: '/category/phones-tablets' },
      { label: 'Electronics', href: '/category/electronics' },
      { label: 'Fashion', href: '/category/fashion' },
      { label: 'Home & Office', href: '/category/home-office' },
      { label: 'Supermarket', href: '/category/supermarket' },
    ],
    'HELP & SUPPORT': [
      { label: 'Help Center', href: '/help' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'How to Shop', href: '/how-to-shop' },
      { label: 'Delivery & Returns', href: '/delivery' },
      { label: 'FAQs', href: '/faqs' },
    ],
    'PAYMENT METHODS': [
      { label: 'Credit/Debit Card', href: '/payment/card' },
      { label: 'Bank Transfer', href: '/payment/bank-transfer' },
      { label: 'Pay on Delivery', href: '/payment/cod' },
      { label: 'JumiaPay', href: '/payment/jumiapay' },
      { label: 'Wallet', href: '/payment/wallet' },
    ],
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter */}
      <div className="bg-gray-800 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-bold mb-2">Stay Updated</h3>
              <p className="text-gray-300">Subscribe to our newsletter for the latest deals</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-grow md:flex-grow-0 md:w-80 px-4 py-3 rounded-l-lg text-gray-900 focus:outline-none"
              />
              <button className="bg-orange-600 hover:bg-orange-700 px-6 py-3 rounded-r-lg font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-lg font-bold mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social & App Download */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h4 className="text-lg font-bold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition-colors">
                  <FaFacebook className="w-5 h-5" />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition-colors">
                  <FaTwitter className="w-5 h-5" />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition-colors">
                  <FaInstagram className="w-5 h-5" />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition-colors">
                  <FaLinkedin className="w-5 h-5" />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-gray-700 p-2 rounded-full transition-colors">
                  <FaYoutube className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-4">Download Our App</h4>
              <div className="flex space-x-3">
                <button className="bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors">
                  <div className="w-6 h-6 bg-white rounded"></div>
                  <div className="text-left">
                    <div className="text-xs">Get it on</div>
                    <div className="font-bold">Google Play</div>
                  </div>
                </button>
                <button className="bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors">
                  <div className="w-6 h-6 bg-white rounded"></div>
                  <div className="text-left">
                    <div className="text-xs">Download on the</div>
                    <div className="font-bold">App Store</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <Link href="/" className="flex items-center">
                <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">J</span>
                </div>
                <span className="ml-2 text-xl font-bold">
                  Jumia<span className="text-orange-600">Shop</span>
                </span>
              </Link>
              <p className="text-gray-400 text-sm mt-2">
                © {new Date().getFullYear()} JumiaShop. All rights reserved.
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4">
              <img src="/images/payments/visa.svg" alt="Visa" className="h-8" />
              <img src="/images/payments/mastercard.svg" alt="MasterCard" className="h-8" />
              <img src="/images/payments/verve.svg" alt="Verve" className="h-8" />
              <img src="/images/payments/paystack.svg" alt="Paystack" className="h-8" />
              <img src="/images/payments/flutterwave.svg" alt="Flutterwave" className="h-8" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;