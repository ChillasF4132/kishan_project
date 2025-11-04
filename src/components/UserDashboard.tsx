import { useState } from 'react';
import { Home, User as UserIcon, LogOut, Star, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { SearchBar } from './SearchBar';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface UserDashboardProps {
  userName: string;
  onWorkerClick: () => void;
  onProfileClick: () => void;
  onLogout: () => void;
}

export function UserDashboard({ userName, onWorkerClick, onProfileClick, onLogout }: UserDashboardProps) {
  const [selectedService, setSelectedService] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');

  const workers = [
    { id: 1, name: 'Rajesh Kumar', profession: 'Electrician', rating: 4.8, reviews: 127, hourlyRate: 25, location: 'New York, NY', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80' },
    { id: 2, name: 'Michael Brown', profession: 'Plumber', rating: 4.6, reviews: 95, hourlyRate: 30, location: 'New York, NY', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80' },
    { id: 3, name: 'David Lee', profession: 'Carpenter', rating: 4.9, reviews: 143, hourlyRate: 28, location: 'Brooklyn, NY', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80' },
    { id: 4, name: 'James Wilson', profession: 'Painter', rating: 4.5, reviews: 78, hourlyRate: 22, location: 'Queens, NY', photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80' },
    { id: 5, name: 'Carlos Rodriguez', profession: 'Helper', rating: 4.7, reviews: 112, hourlyRate: 18, location: 'Manhattan, NY', photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80' },
    { id: 6, name: 'Ahmed Hassan', profession: 'Labour', rating: 4.4, reviews: 64, hourlyRate: 20, location: 'Bronx, NY', photo: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=400&q=80' },
  ];

  const handleSearch = (service: string, location: string) => {
    setSelectedService(service);
    setSelectedLocation(location);
    console.log('Searching:', { service, location });
  };

  const filteredWorkers = workers.filter(worker => {
    const matchesService = !selectedService || selectedService === 'all' || worker.profession.toLowerCase() === selectedService.toLowerCase();
    const matchesLocation = !selectedLocation || worker.location.toLowerCase().includes(selectedLocation.toLowerCase());
    return matchesService && matchesLocation;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-emerald-50 to-blue-50">
      {/* Navigation */}
      <nav className="px-6 py-4 bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-lg flex items-center justify-center">
              <Home className="w-6 h-6 text-white" />
            </div>
            <span className="text-teal-700">WorkMate</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gray-700">Welcome, {userName}!</span>
            <Button variant="ghost" onClick={onProfileClick} className="text-teal-700">
              <UserIcon className="w-4 h-4 mr-2" />
              Profile
            </Button>
            <Button variant="outline" onClick={onLogout} className="text-red-600 border-red-300 hover:bg-red-50">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      {/* Search Bar Section */}
      <section className="px-6 py-8 bg-white/50 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6">
            <h2 className="text-gray-900 mb-2">Find Workers Near You</h2>
            <p className="text-gray-600">Search by service type and location to find the perfect worker</p>
          </div>
          <SearchBar onSearch={handleSearch} />
        </div>
      </section>

      {/* Workers Grid */}
      <section className="px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <h2 className="text-gray-900 mb-2">
              {filteredWorkers.length > 0 ? 'Available Workers' : 'No Workers Found'}
            </h2>
            <p className="text-gray-600">
              {selectedService || selectedLocation 
                ? `Showing ${filteredWorkers.length} results ${selectedService ? `for ${selectedService}` : ''} ${selectedLocation ? `in ${selectedLocation}` : ''}`
                : `${filteredWorkers.length} verified workers ready to help`
              }
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWorkers.map((worker) => (
              <Card key={worker.id} className="hover:shadow-xl transition-all cursor-pointer" onClick={onWorkerClick}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <Avatar className="w-16 h-16">
                      <AvatarImage src={worker.photo} alt={worker.name} />
                      <AvatarFallback>{worker.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="text-gray-900 mb-1">{worker.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{worker.profession}</p>
                      <div className="flex items-center gap-1 mb-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm text-gray-900">{worker.rating}</span>
                        <span className="text-xs text-gray-600">({worker.reviews})</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-600">
                        <MapPin className="w-3 h-3" />
                        {worker.location}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t">
                    <div>
                      <span className="text-2xl text-teal-700">${worker.hourlyRate}</span>
                      <span className="text-sm text-gray-600">/hour</span>
                    </div>
                    <Button 
                      className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700"
                      onClick={(e) => {
                        e.stopPropagation();
                        onWorkerClick();
                      }}
                    >
                      View Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
