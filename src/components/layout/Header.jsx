import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useUser } from '../../context/UserContext';
import { Cpu, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const location = useLocation();
  const { user, computeCredits } = useUser();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '/', current: location.pathname === '/' },
    { name: 'Marketplace', href: '/marketplace', current: location.pathname === '/marketplace' },
    { name: 'Execute', href: '/execute', current: location.pathname === '/execute' },
    { name: 'Optimize', href: '/optimize', current: location.pathname === '/optimize' },
    { name: 'Dashboard', href: '/dashboard', current: location.pathname === '/dashboard' },
  ];

  return (
    <header className="bg-surface shadow-card border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Cpu className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-text-primary">DecentraCompute</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  item.current
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-text-secondary hover:text-primary'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* User Info & Connect Button */}
          <div className="flex items-center space-x-4">
            {user && (
              <div className="hidden sm:flex items-center space-x-2 text-sm">
                <span className="text-text-secondary">Credits:</span>
                <span className="font-semibold text-accent">{computeCredits}</span>
              </div>
            )}
            <ConnectButton />
            
            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`block px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  item.current
                    ? 'text-primary bg-blue-50'
                    : 'text-text-secondary hover:text-primary hover:bg-gray-50'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            {user && (
              <div className="px-3 py-2 text-sm border-t border-gray-100 mt-2">
                <span className="text-text-secondary">Credits: </span>
                <span className="font-semibold text-accent">{computeCredits}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}