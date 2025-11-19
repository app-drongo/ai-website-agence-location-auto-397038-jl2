'use client';

import { useEffect, useState } from 'react';
import {
  Car,
  MapPin,
  Phone,
  Mail,
  Clock,
  Star,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ArrowUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

export default function Footer() {
  const navigate = useSmartNavigation();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const companyLinks = [
    { name: 'À Propos', href: '/about' },
    { name: 'Notre Flotte', href: '/fleet' },
  ];

  const legalLinks = [
    { name: 'Conditions Générales', href: '/terms' },
    { name: 'Politique de Confidentialité', href: '/privacy' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  const stats = [
    { number: '500+', label: 'Véhicules' },
    { number: '15+', label: 'Agences' },
    { number: '10k+', label: 'Clients Satisfaits' },
    { number: '24/7', label: 'Support' },
  ];

  return (
    <footer className="relative bg-card border-t border-border overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative">
        {/* Stats Section */}
        <div className="border-b border-border/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="text-center group animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                    <span data-editable={`stat-${index}-number`}>{stat.number}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span data-editable={`stat-${index}-label`}>{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center space-x-3 group">
                <div className="relative">
                  <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Car className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full flex items-center justify-center">
                    <MapPin className="w-2 h-2 text-accent-foreground" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">
                    <span data-editable="brand-name">AutoLocation Pro</span>
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    <span data-editable="brand-tagline">Votre partenaire mobilité</span>
                  </p>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed max-w-md">
                <span data-editable="brand-description">
                  Découvrez notre flotte exceptionnelle de véhicules pour tous vos besoins. De la
                  citadine économique au SUV premium, nous avons la voiture parfaite pour votre
                  voyage.
                </span>
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm group hover:text-primary transition-colors">
                  <Phone className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                  <span data-editable="phone">+33 1 23 45 67 89</span>
                </div>
                <div className="flex items-center space-x-3 text-sm group hover:text-primary transition-colors">
                  <Mail className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                  <span data-editable="email">contact@autolocation-pro.fr</span>
                </div>
                <div className="flex items-center space-x-3 text-sm group hover:text-primary transition-colors">
                  <Clock className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                  <span data-editable="hours">Lun-Dim: 7h00 - 22h00</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <button
                    key={social.label}
                    onClick={() => navigate(social.href)}
                    className="w-10 h-10 bg-secondary hover:bg-primary rounded-lg flex items-center justify-center group transition-all duration-300 hover:scale-110"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4 text-secondary-foreground group-hover:text-primary-foreground transition-colors" />
                  </button>
                ))}
              </div>
            </div>

            {/* Company Links */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-foreground flex items-center space-x-2">
                <div className="w-1 h-6 bg-primary rounded-full" />
                <span data-editable="company-title">Entreprise</span>
              </h4>
              <ul className="space-y-3">
                {companyLinks.map((link, index) => (
                  <li key={link.name}>
                    <button
                      onClick={() => navigate(link.href)}
                      className="text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center space-x-2 group"
                    >
                      <div className="w-1 h-1 bg-muted-foreground rounded-full group-hover:bg-primary group-hover:scale-150 transition-all duration-200" />
                      <span data-editable={`company-link-${index}`}>{link.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-foreground flex items-center space-x-2">
                <div className="w-1 h-6 bg-accent rounded-full" />
                <span data-editable="legal-title">Légal</span>
              </h4>
              <ul className="space-y-3">
                {legalLinks.map((link, index) => (
                  <li key={link.name}>
                    <button
                      onClick={() => navigate(link.href)}
                      className="text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center space-x-2 group"
                    >
                      <div className="w-1 h-1 bg-muted-foreground rounded-full group-hover:bg-primary group-hover:scale-150 transition-all duration-200" />
                      <span data-editable={`legal-link-${index}`}>{link.name}</span>
                    </button>
                  </li>
                ))}
              </ul>

              {/* Trust Indicators */}
              <div className="pt-4 space-y-3">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span data-editable="rating">4.9/5 sur Google</span>
                </div>
                <div className="text-xs text-muted-foreground">
                  <span data-editable="certification">Certifié ISO 9001</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/50 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
              <p className="text-sm text-muted-foreground text-center sm:text-left">
                <span data-editable="copyright">
                  © 2024 AutoLocation Pro. Tous droits réservés.
                </span>
              </p>
              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                <span data-editable="made-with">Fait avec ❤️ en France</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Button
          onClick={scrollToTop}
          size="icon"
          className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in-up"
          aria-label="Retour en haut"
        >
          <ArrowUp className="w-5 h-5" />
        </Button>
      )}
    </footer>
  );
}
