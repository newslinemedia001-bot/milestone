import { MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'wouter';
import milestoneLogo from '@/assets/milestone-logo.png';

export function Footer() {
  return (
    <footer className="bg-muted border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <Link href="/">
              <div className="flex items-center space-x-3 mb-4 cursor-pointer" data-testid="footer-logo">
                <img 
                  src={milestoneLogo} 
                  alt="Milestone Institute" 
                  className="w-10 h-10 object-contain"
                />
                <div>
                  <h3 className="text-xl font-bold text-foreground">Milestone Radio</h3>
                  <p className="text-sm text-muted-foreground">Learn, Grow & Thrive</p>
                </div>
              </div>
            </Link>
            <p className="text-muted-foreground mb-4 max-w-md" data-testid="footer-description">
              Broadcasting educational excellence and community news from Milestone Institute. 
              Inspiring minds and building futures through quality education and communication.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-background border border-border rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                data-testid="social-facebook"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-background border border-border rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                data-testid="social-twitter"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-background border border-border rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                data-testid="social-instagram"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-background border border-border rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                data-testid="social-youtube"
              >
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4" data-testid="footer-links-title">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-about">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-programs">
                  Programs
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-admissions">
                  Admissions
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-student-life">
                  Student Life
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-alumni">
                  Alumni
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4" data-testid="footer-contact-title">
              Contact
            </h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="text-primary mt-1 h-4 w-4" />
                <p className="text-muted-foreground text-sm" data-testid="contact-address">
                  Milestone Institute<br />Educational Complex<br />Nairobi, Kenya
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="text-primary h-4 w-4" />
                <p className="text-muted-foreground text-sm" data-testid="contact-phone">
                  +254 700 000 000
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-primary h-4 w-4" />
                <p className="text-muted-foreground text-sm" data-testid="contact-email">
                  info@milestoneinstitute.ac.ke
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm" data-testid="copyright">
            © 2024 Milestone Institute. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors" data-testid="link-privacy">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors" data-testid="link-terms">
              Terms of Service
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors" data-testid="link-cookies">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
