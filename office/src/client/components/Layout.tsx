import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSession } from 'modelence/client';
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  MessageCircle,
  ChevronUp,
} from 'lucide-react';
import { Button } from './ui/Button';
import { cn } from '@/client/lib/utils';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Blog', href: '/blog' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Contact', href: '/contact' },
];

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();
  const { user } = useSession();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <div className="bg-blue-600 text-white py-2 text-sm hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:+977-XXX-XXXXXXX" className="flex items-center gap-1.5 hover:text-blue-200 transition-colors">
              <Phone className="h-3.5 w-3.5" />
              <span>+977-XXX-XXXXXXX</span>
            </a>
            <a href="mailto:contact@drchaudhary.com.np" className="flex items-center gap-1.5 hover:text-blue-200 transition-colors">
              <Mail className="h-3.5 w-3.5" />
              <span>contact@drchaudhary.com.np</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              <span>Sun-Fri: 9:00 AM - 5:00 PM</span>
            </div>
            {user && (
              <Link to="/admin" className="text-blue-200 hover:text-white transition-colors">
                Admin Dashboard
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <header
        className={cn(
          'sticky top-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-white shadow-md py-2'
            : 'bg-white/95 backdrop-blur-sm py-4'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full gradient-medical flex items-center justify-center text-white font-bold text-xl">
                AC
              </div>
              <div className="hidden sm:block">
                <div className="font-bold text-gray-900 text-lg leading-tight">
                  Dr. Amardeep Chaudhary
                </div>
                <div className="text-xs text-blue-600 font-medium">
                  Nuclear Medicine Specialist
                </div>
              </div>
            </Link>

            {/* Desktop navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    'px-4 py-2 rounded-md text-sm font-medium transition-colors',
                    location.pathname === item.href
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* CTA button */}
            <div className="hidden lg:flex items-center gap-4">
              <Link to="/appointment">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  Book Appointment
                </Button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </nav>

          {/* Mobile menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden py-4 border-t mt-4 animate-in">
              <div className="flex flex-col gap-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={cn(
                      'px-4 py-3 rounded-md text-sm font-medium transition-colors',
                      location.pathname === item.href
                        ? 'text-blue-600 bg-blue-50'
                        : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                    )}
                  >
                    {item.name}
                  </Link>
                ))}
                <Link to="/appointment" className="mt-4">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    Book Appointment
                  </Button>
                </Link>
                {user && (
                  <Link to="/admin" className="mt-2">
                    <Button variant="outline" className="w-full">
                      Admin Dashboard
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300">
        {/* Main footer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* About column */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full gradient-medical flex items-center justify-center text-white font-bold text-xl">
                  AC
                </div>
                <div>
                  <div className="font-bold text-white text-lg">
                    Dr. Amardeep Chaudhary
                  </div>
                  <div className="text-xs text-blue-400">
                    Nuclear Medicine Specialist
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-400 mb-4">
                Providing advanced nuclear medicine and molecular imaging services
                at Birat Medical College Teaching Hospital, Nepal.
              </p>
              <div className="flex gap-3">
                <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition-colors">
                  <Facebook className="h-4 w-4" />
                </a>
                <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition-colors">
                  <Twitter className="h-4 w-4" />
                </a>
                <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition-colors">
                  <Linkedin className="h-4 w-4" />
                </a>
                <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition-colors">
                  <Youtube className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h3 className="text-white font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-white font-semibold mb-4">Our Services</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/services/pet-ct-scan" className="text-sm text-gray-400 hover:text-white transition-colors">
                    PET-CT Scan
                  </Link>
                </li>
                <li>
                  <Link to="/services/thyroid-scan-therapy" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Thyroid Scan & Therapy
                  </Link>
                </li>
                <li>
                  <Link to="/services/bone-scan" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Bone Scan
                  </Link>
                </li>
                <li>
                  <Link to="/services/cardiac-imaging" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Cardiac Imaging
                  </Link>
                </li>
                <li>
                  <Link to="/services/renal-scan" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Renal Scan
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact info */}
            <div>
              <h3 className="text-white font-semibold mb-4">Contact Info</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-400">
                    Birat Medical College Teaching Hospital,
                    <br />
                    Biratnagar, Nepal
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-blue-400 flex-shrink-0" />
                  <a href="tel:+977-XXX-XXXXXXX" className="text-sm text-gray-400 hover:text-white transition-colors">
                    +977-XXX-XXXXXXX
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-blue-400 flex-shrink-0" />
                  <a href="mailto:contact@drchaudhary.com.np" className="text-sm text-gray-400 hover:text-white transition-colors">
                    contact@drchaudhary.com.np
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-blue-400 flex-shrink-0" />
                  <span className="text-sm text-gray-400">Sun-Fri: 9:00 AM - 5:00 PM</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-500">
                &copy; {new Date().getFullYear()} Dr. Amardeep Chaudhary. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm text-gray-500">
                <Link to="/terms" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp floating button */}
      <a
        href="https://wa.me/977XXXXXXXXXX"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-green-600 hover:scale-110 transition-all duration-300"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-7 w-7" />
      </a>

      {/* Scroll to top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 z-50 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-700 hover:scale-110 transition-all duration-300 animate-in"
          aria-label="Scroll to top"
        >
          <ChevronUp className="h-6 w-6" />
        </button>
      )}
    </div>
  );
}
