'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import {
  Car,
  Users,
  Fuel,
  Settings,
  Star,
  MapPin,
  Calendar,
  Search,
  Filter,
  Heart,
  Eye,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface Vehicle {
  id: string;
  name: string;
  category: 'economy' | 'compact' | 'suv' | 'luxury' | 'sport' | 'van';
  image: string;
  price: number;
  rating: number;
  reviews: number;
  passengers: number;
  transmission: 'manual' | 'automatic';
  fuel: 'essence' | 'diesel' | 'hybrid' | 'electric';
  features: string[];
  available: boolean;
  popular: boolean;
}

const vehicles: Vehicle[] = [
  {
    id: '1',
    name: 'Peugeot 208',
    category: 'economy',
    image: '/api/placeholder/400/250',
    price: 25,
    rating: 4.5,
    reviews: 128,
    passengers: 5,
    transmission: 'manual',
    fuel: 'essence',
    features: ['Climatisation', 'Bluetooth', 'GPS'],
    available: true,
    popular: true,
  },
  {
    id: '2',
    name: 'BMW X3',
    category: 'suv',
    image: '/api/placeholder/400/250',
    price: 85,
    rating: 4.8,
    reviews: 94,
    passengers: 5,
    transmission: 'automatic',
    fuel: 'diesel',
    features: ['Cuir', 'Toit panoramique', 'Caméra de recul'],
    available: true,
    popular: false,
  },
  {
    id: '3',
    name: 'Tesla Model 3',
    category: 'luxury',
    image: '/api/placeholder/400/250',
    price: 120,
    rating: 4.9,
    reviews: 156,
    passengers: 5,
    transmission: 'automatic',
    fuel: 'electric',
    features: ['Autopilot', 'Écran tactile', 'Supercharge'],
    available: true,
    popular: true,
  },
  {
    id: '4',
    name: 'Renault Clio',
    category: 'compact',
    image: '/api/placeholder/400/250',
    price: 30,
    rating: 4.3,
    reviews: 89,
    passengers: 5,
    transmission: 'manual',
    fuel: 'essence',
    features: ['Climatisation', 'Radio', 'Direction assistée'],
    available: false,
    popular: false,
  },
  {
    id: '5',
    name: 'Porsche 911',
    category: 'sport',
    image: '/api/placeholder/400/250',
    price: 250,
    rating: 5.0,
    reviews: 67,
    passengers: 2,
    transmission: 'automatic',
    fuel: 'essence',
    features: ['Sport+', 'Cuir premium', 'Son Bose'],
    available: true,
    popular: true,
  },
  {
    id: '6',
    name: 'Mercedes Vito',
    category: 'van',
    image: '/api/placeholder/400/250',
    price: 95,
    rating: 4.6,
    reviews: 43,
    passengers: 8,
    transmission: 'automatic',
    fuel: 'diesel',
    features: ['Grand espace', 'Clim arrière', 'Bluetooth'],
    available: true,
    popular: false,
  },
];

const categories = [
  { id: 'all', name: 'Tous', icon: Car },
  { id: 'economy', name: 'Économique', icon: Car },
  { id: 'compact', name: 'Compacte', icon: Car },
  { id: 'suv', name: 'SUV', icon: Car },
  { id: 'luxury', name: 'Luxe', icon: Star },
  { id: 'sport', name: 'Sport', icon: Settings },
  { id: 'van', name: 'Utilitaire', icon: Users },
];

export default function Productcatalog() {
  const navigate = useSmartNavigation();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'price' | 'rating' | 'name'>('price');
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const itemsPerPage = 6;

  // Filter and sort vehicles
  const filteredVehicles = vehicles
    .filter(vehicle => {
      const matchesCategory = selectedCategory === 'all' || vehicle.category === selectedCategory;
      const matchesSearch = vehicle.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

  // Pagination
  const totalPages = Math.ceil(filteredVehicles.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedVehicles = filteredVehicles.slice(startIndex, startIndex + itemsPerPage);

  const toggleFavorite = (vehicleId: string) => {
    setFavorites(prev =>
      prev.includes(vehicleId) ? prev.filter(id => id !== vehicleId) : [...prev, vehicleId]
    );
  };

  const handleCategoryChange = (category: string) => {
    setIsLoading(true);
    setSelectedCategory(category);
    setCurrentPage(1);
    setTimeout(() => setIsLoading(false), 300);
  };

  const getFuelIcon = (fuel: string) => {
    switch (fuel) {
      case 'electric':
        return '⚡';
      case 'hybrid':
        return '🔋';
      case 'diesel':
        return '⛽';
      default:
        return '⛽';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'luxury':
        return 'bg-accent text-accent-foreground';
      case 'sport':
        return 'bg-primary text-primary-foreground';
      case 'suv':
        return 'bg-secondary text-secondary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory]);

  return (
    <section className="bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            <span data-editable="catalog-title">Notre Flotte de Véhicules</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="catalog-subtitle">
              Découvrez notre large gamme de véhicules adaptés à tous vos besoins. Des citadines
              économiques aux voitures de luxe, trouvez le véhicule parfait pour votre voyage.
            </span>
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-6">
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="text"
              placeholder="Rechercher un véhicule..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="pl-10 bg-card border-border"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
            {categories.map(category => {
              const Icon = category.icon;
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleCategoryChange(category.id)}
                  className="flex items-center gap-2 transition-all duration-200 hover:scale-105"
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{category.name}</span>
                </Button>
              );
            })}
          </div>

          {/* Sort and Filter Controls */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as 'price' | 'rating' | 'name')}
                className="bg-card border border-border rounded-md px-3 py-1 text-sm text-foreground"
              >
                <option value="price">Prix croissant</option>
                <option value="rating">Mieux notés</option>
                <option value="name">Nom A-Z</option>
              </select>
            </div>
            <div className="text-sm text-muted-foreground">
              {filteredVehicles.length} véhicule{filteredVehicles.length > 1 ? 's' : ''} trouvé
              {filteredVehicles.length > 1 ? 's' : ''}
            </div>
          </div>
        </div>

        {/* Vehicle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {isLoading
            ? // Loading skeleton
              Array.from({ length: 6 }).map((_, index) => (
                <Card key={index} className="overflow-hidden animate-pulse">
                  <div className="h-48 bg-muted"></div>
                  <CardContent className="p-6">
                    <div className="h-4 bg-muted rounded mb-2"></div>
                    <div className="h-6 bg-muted rounded mb-4"></div>
                    <div className="flex justify-between items-center">
                      <div className="h-4 bg-muted rounded w-20"></div>
                      <div className="h-8 bg-muted rounded w-24"></div>
                    </div>
                  </CardContent>
                </Card>
              ))
            : paginatedVehicles.map((vehicle, index) => (
                <Card
                  key={vehicle.id}
                  className={`group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                    !vehicle.available ? 'opacity-60' : ''
                  }`}
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                    />

                    {/* Overlay badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {vehicle.popular && (
                        <Badge className="bg-primary text-primary-foreground">⭐ Populaire</Badge>
                      )}
                      {!vehicle.available && <Badge variant="destructive">Indisponible</Badge>}
                    </div>

                    {/* Action buttons */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="h-8 w-8 p-0"
                        onClick={() => toggleFavorite(vehicle.id)}
                      >
                        <Heart
                          className={`h-4 w-4 ${
                            favorites.includes(vehicle.id) ? 'fill-current text-red-500' : ''
                          }`}
                        />
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="h-8 w-8 p-0"
                        onClick={() => navigate(`/vehicle/${vehicle.id}`)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Category badge */}
                    <div className="absolute bottom-4 left-4">
                      <Badge className={getCategoryColor(vehicle.category)}>
                        {categories.find(c => c.id === vehicle.category)?.name}
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                        {vehicle.name}
                      </h3>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-current text-yellow-500" />
                        <span className="text-sm font-medium">{vehicle.rating}</span>
                        <span className="text-xs text-muted-foreground">({vehicle.reviews})</span>
                      </div>
                    </div>

                    {/* Vehicle specs */}
                    <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{vehicle.passengers}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Settings className="h-4 w-4" />
                        <span>{vehicle.transmission === 'automatic' ? 'Auto' : 'Man'}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>{getFuelIcon(vehicle.fuel)}</span>
                        <span className="capitalize">{vehicle.fuel}</span>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-1">
                        {vehicle.features.slice(0, 3).map((feature, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                        {vehicle.features.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{vehicle.features.length - 3}
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Price and CTA */}
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-primary">{vehicle.price}€</span>
                        <span className="text-sm text-muted-foreground">/jour</span>
                      </div>
                      <Button
                        onClick={() => navigate(`/booking/${vehicle.id}`)}
                        disabled={!vehicle.available}
                        className="transition-all duration-200 hover:scale-105"
                      >
                        {vehicle.available ? 'Réserver' : 'Indisponible'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <Button
                key={page}
                variant={currentPage === page ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCurrentPage(page)}
                className="min-w-[40px]"
              >
                {page}
              </Button>
            ))}

            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}

        {/* Empty state */}
        {filteredVehicles.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <Car className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">Aucun véhicule trouvé</h3>
            <p className="text-muted-foreground mb-4">
              Essayez de modifier vos critères de recherche ou de sélectionner une autre catégorie.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
            >
              Réinitialiser les filtres
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
