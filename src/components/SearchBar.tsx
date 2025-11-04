import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface SearchBarProps {
  onSearch?: (service: string, location: string) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [service, setService] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = () => {
    if (onSearch) {
      onSearch(service, location);
    } else {
      console.log('Searching for:', { service, location });
      // Mock search - in real app would filter workers by location
      alert(`Searching for ${service || 'all services'} near ${location || 'your location'}`);
    }
  };

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // In a real app, this would reverse geocode the coordinates
          setLocation('Current Location');
          console.log('Coordinates:', position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          console.error('Error getting location:', error);
          alert('Unable to get your location. Please enter it manually.');
        }
      );
    } else {
      alert('Geolocation is not supported by your browser');
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4 md:p-6">
      <div className="text-center mb-4">
        <h3 className="text-gray-900 mb-1">Find Workers Near You</h3>
        <p className="text-sm text-gray-600">Search by service type and location</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-3">
        <div className="space-y-2">
          <label className="text-sm text-gray-700 block">Service Type</label>
          <Select value={service} onValueChange={setService}>
            <SelectTrigger className="w-full border-gray-300 focus:border-teal-500">
              <SelectValue placeholder="All Services" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Services</SelectItem>
              <SelectItem value="carpenter">🔨 Carpenter</SelectItem>
              <SelectItem value="electrician">⚡ Electrician</SelectItem>
              <SelectItem value="plumber">🔧 Plumber</SelectItem>
              <SelectItem value="painter">🎨 Painter</SelectItem>
              <SelectItem value="helper">👷 Helper</SelectItem>
              <SelectItem value="labour">💪 Labour</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-gray-700 block">Location</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Enter city or zip code"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="pl-10 pr-20 border-gray-300 focus:border-teal-500"
            />
            <button
              type="button"
              onClick={handleGetCurrentLocation}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-teal-600 hover:text-teal-700 px-2 py-1 rounded hover:bg-teal-50 transition-colors"
            >
              Use GPS
            </button>
          </div>
        </div>

        <div className="flex items-end">
          <Button
            onClick={handleSearch}
            className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 shadow-md"
          >
            <Search className="w-4 h-4 mr-2" />
            Search Workers
          </Button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 items-center justify-center">
        <span className="text-xs text-gray-500">Popular:</span>
        {['New York', 'Los Angeles', 'Chicago', 'Houston', 'Miami'].map((city) => (
          <button
            key={city}
            onClick={() => setLocation(city)}
            className="text-xs px-3 py-1 rounded-full bg-teal-50 text-teal-700 hover:bg-teal-100 transition-colors"
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}
