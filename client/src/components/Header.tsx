import { Menu, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import milestoneLogo from '@/assets/milestone-logo.png';

interface HeaderProps {
  onAdminClick: () => void;
}

export function Header({ onAdminClick }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <Link href="/">
            <div className="flex items-center space-x-3 cursor-pointer" data-testid="logo-brand">
              <img 
                src={milestoneLogo} 
                alt="Milestone Institute" 
                className="w-12 h-12 object-contain"
              />
              <div>
                <h1 className="text-xl font-bold text-primary">Milestone Radio</h1>
                <p className="text-xs text-muted-foreground">Learn, Grow & Thrive</p>
              </div>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-foreground hover:text-primary font-medium transition-colors" data-testid="nav-home">
              Home
            </Link>
            <a href="#radio" className="text-foreground hover:text-primary font-medium transition-colors" data-testid="nav-radio">
              Live Radio
            </a>
            <a href="#news" className="text-foreground hover:text-primary font-medium transition-colors" data-testid="nav-news">
              News
            </a>
            <a href="#about" className="text-foreground hover:text-primary font-medium transition-colors" data-testid="nav-about">
              About
            </a>
            <a href="#contact" className="text-foreground hover:text-primary font-medium transition-colors" data-testid="nav-contact">
              Contact
            </a>
          </nav>

          {/* Admin Login Button */}
          <div className="flex items-center space-x-4">
            <Button
              onClick={onAdminClick}
              className="hidden md:flex items-center space-x-2"
              data-testid="admin-toggle"
            >
              <Shield className="h-4 w-4" />
              <span>Admin</span>
            </Button>
            
            {/* Mobile Menu Button */}
            <Button variant="ghost" size="sm" className="md:hidden" data-testid="mobile-menu">
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
