'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Car, MapPin, Star, Users, Shield, Clock } from 'lucide-react';

export default function Hero() {
  const navigate = useSmartNavigation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const heroSlides = [
    {
      title: 'Votre Liberté de Voyage Commence Ici',
      subtitle: 'Découvrez notre flotte premium de véhicules pour tous vos besoins',
      image: 'bg-gradient-to-br from-primary via-primary/90 to-accent',
      accent: 'Plus de 500 véhicules disponibles',
    },
    {
      title: 'Explorez Sans Limites',
      subtitle: 'Des citadines aux SUV de luxe, trouvez le véhicule parfait',
      image: 'bg-gradient-to-br from-accent via-secondary to-primary/80',
      accent: 'Réservation en 2 minutes',
    },
    {
      title: 'Excellence & Confiance',
      subtitle: "15 ans d'expérience au service de vos déplacements",
      image: 'bg-gradient-to-br from-secondary via-accent/90 to-primary',
      accent: '98% de satisfaction client',
    },
  ];

  const features = [
    { icon: Car, label: 'Flotte Premium', value: '500+' },
    { icon: Users, label: 'Clients Satisfaits', value: '50K+' },
    { icon: MapPin, label: 'Agences', value: '25+' },
    { icon: Shield, label: 'Assurance', value: '100%' },
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  return (
    <section className="relative min-h-screen overflow-hidden bg-background">
      {/* Animated Background */}
      <div className="absolute inset-0 transition-all duration-1000 ease-in-out">
        <div className={`absolute inset-0 ${heroSlides[currentSlide].image} opacity-90`} />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/20 rounded-full blur-xl animate-pulse" />
        <div
          className="absolute bottom-32 right-16 w-24 h-24 bg-accent/30 rounded-full blur-lg animate-bounce"
          style={{ animationDelay: '1s', animationDuration: '3s' }}
        />
        <div
          className="absolute top-1/2 left-1/4 w-16 h-16 bg-secondary/25 rounded-full blur-md animate-pulse"
          style={{ animationDelay: '2s' }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div
            className={`space-y-8 transform transition-all duration-1000 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'
            }`}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-card/80 backdrop-blur-sm border border-border rounded-full px-4 py-2 text-sm text-muted-foreground">
              <Star className="w-4 h-4 text-accent fill-accent" />
              <span data-editable="badge">{heroSlides[currentSlide].accent}</span>
            </div>

            {/* Main Title */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
                <span
                  data-editable="title"
                  className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
                >
                  {heroSlides[currentSlide].title}
                </span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
                <span data-editable="subtitle">{heroSlides[currentSlide].subtitle}</span>
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                onClick={() => navigate('/catalogue')}
              >
                <Car className="w-5 h-5 mr-2" />
                <span data-editable="cta-primary">Voir Notre Flotte</span>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-6 text-lg font-semibold rounded-xl backdrop-blur-sm bg-card/50 transition-all duration-300"
                onClick={() => navigate('/contact')}
              >
                <Clock className="w-5 h-5 mr-2" />
                <span data-editable="cta-secondary">Réservation Rapide</span>
              </Button>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className={`p-4 bg-card/60 backdrop-blur-sm border-border/50 hover:bg-card/80 transition-all duration-300 transform hover:scale-105 ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="text-center space-y-2">
                    <feature.icon className="w-6 h-6 mx-auto text-primary" />
                    <div className="text-2xl font-bold text-foreground">{feature.value}</div>
                    <div className="text-xs text-muted-foreground">{feature.label}</div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Right Content - Interactive Car Showcase */}
          <div
            className={`relative transform transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'
            }`}
          >
            {/* Main Showcase Card */}
            <Card className="relative overflow-hidden bg-card/80 backdrop-blur-lg border-border/50 shadow-2xl">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20 p-8 flex items-center justify-center">
                {/* Car Icon with Animation */}
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
                  <div className="relative bg-primary/10 backdrop-blur-sm rounded-full p-12 border border-primary/20">
                    <Car
                      className="w-24 h-24 text-primary animate-bounce"
                      style={{ animationDuration: '2s' }}
                    />
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute top-4 right-4 bg-accent/20 backdrop-blur-sm rounded-lg px-3 py-1 text-sm text-accent font-semibold">
                  Premium
                </div>

                <div className="absolute bottom-4 left-4 bg-secondary/20 backdrop-blur-sm rounded-lg px-3 py-1 text-sm text-secondary-foreground">
                  Disponible 24/7
                </div>
              </div>

              <div className="p-6 space-y-4">
                <h3 className="text-xl font-semibold text-foreground">
                  <span data-editable="showcase-title">Véhicules Premium</span>
                </h3>
                <p className="text-muted-foreground">
                  <span data-editable="showcase-desc">
                    Découvrez notre sélection de véhicules haut de gamme, entretenus avec soin pour
                    votre confort et sécurité.
                  </span>
                </p>

                {/* Progress Indicators */}
                <div className="flex gap-2 pt-4">
                  {heroSlides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === currentSlide
                          ? 'w-8 bg-primary'
                          : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </Card>

            {/* Floating Stats */}
            <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground rounded-xl p-4 shadow-lg animate-pulse">
              <div className="text-center">
                <div className="text-2xl font-bold">4.9★</div>
                <div className="text-xs opacity-90">Note moyenne</div>
              </div>
            </div>

            <div
              className="absolute -bottom-4 -left-4 bg-secondary text-secondary-foreground rounded-xl p-4 shadow-lg"
              style={{ animation: 'bounce 2s infinite', animationDelay: '1s' }}
            >
              <div className="text-center">
                <div className="text-2xl font-bold">15+</div>
                <div className="text-xs opacity-90">Années d'expérience</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
