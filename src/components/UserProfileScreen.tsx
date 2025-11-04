import { useState } from 'react';
import { User, Calendar, Settings, Clock, MapPin, Star, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

interface UserProfileScreenProps {
  onLogout: () => void;
  onBack: () => void;
}

export function UserProfileScreen({ onLogout, onBack }: UserProfileScreenProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('Sarah Johnson');
  const [email, setEmail] = useState('sarah.johnson@example.com');
  const [phone, setPhone] = useState('+1 (555) 123-4567');
  const [address, setAddress] = useState('123 Main St, New York, NY 10001');

  const bookingHistory = [
    {
      id: 1,
      workerName: 'Rajesh Kumar',
      profession: 'Electrician',
      date: '2025-10-10',
      time: '10:00 AM',
      status: 'Completed',
      amount: 75,
      rating: 5,
    },
    {
      id: 2,
      workerName: 'Michael Brown',
      profession: 'Plumber',
      date: '2025-10-05',
      time: '2:00 PM',
      status: 'Completed',
      amount: 120,
      rating: 4,
    },
    {
      id: 3,
      workerName: 'David Lee',
      profession: 'Carpenter',
      date: '2025-10-15',
      time: '9:00 AM',
      status: 'Upcoming',
      amount: 200,
      rating: null,
    },
  ];

  const handleSave = () => {
    setEditing(false);
    alert('Profile updated successfully!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-emerald-50 to-blue-50">
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Button variant="ghost" onClick={onBack} className="text-teal-700">
            ← Back to Dashboard
          </Button>
          <Button variant="outline" onClick={onLogout} className="text-red-600 border-red-300 hover:bg-red-50">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6 text-center">
                <Avatar className="w-24 h-24 mx-auto mb-4">
                  <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" />
                  <AvatarFallback>SJ</AvatarFallback>
                </Avatar>
                <h2 className="text-gray-900 mb-1">{name}</h2>
                <p className="text-sm text-gray-600 mb-4">{email}</p>
                
                <div className="bg-teal-50 rounded-lg p-4 mb-4">
                  <div className="text-2xl text-teal-700 mb-1">{bookingHistory.length}</div>
                  <div className="text-sm text-gray-600">Total Bookings</div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="bg-emerald-50 rounded-lg p-3">
                    <div className="text-lg text-emerald-700">
                      {bookingHistory.filter(b => b.status === 'Completed').length}
                    </div>
                    <div className="text-xs text-gray-600">Completed</div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-3">
                    <div className="text-lg text-blue-700">
                      {bookingHistory.filter(b => b.status === 'Upcoming').length}
                    </div>
                    <div className="text-xs text-gray-600">Upcoming</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="profile" className="space-y-4">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="profile">
                  <User className="w-4 h-4 mr-2" />
                  Profile
                </TabsTrigger>
                <TabsTrigger value="bookings">
                  <Calendar className="w-4 h-4 mr-2" />
                  Bookings
                </TabsTrigger>
                <TabsTrigger value="settings">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle>Personal Information</CardTitle>
                      {!editing ? (
                        <Button variant="outline" onClick={() => setEditing(true)} size="sm">
                          Edit Profile
                        </Button>
                      ) : (
                        <div className="flex gap-2">
                          <Button variant="outline" onClick={() => setEditing(false)} size="sm">
                            Cancel
                          </Button>
                          <Button onClick={handleSave} size="sm" className="bg-teal-600 hover:bg-teal-700">
                            Save Changes
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={!editing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={!editing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        disabled={!editing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address">Address</Label>
                      <Input
                        id="address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        disabled={!editing}
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Bookings Tab */}
              <TabsContent value="bookings">
                <Card>
                  <CardHeader>
                    <CardTitle>Booking History</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {bookingHistory.map((booking) => (
                      <div key={booking.id}>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-gray-900">{booking.workerName}</h3>
                              <Badge variant={booking.status === 'Completed' ? 'default' : 'secondary'}>
                                {booking.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{booking.profession}</p>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {new Date(booking.date).toLocaleDateString()}
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {booking.time}
                              </div>
                            </div>
                            {booking.rating && (
                              <div className="flex items-center gap-1 mt-2">
                                {[...Array(booking.rating)].map((_, i) => (
                                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                ))}
                              </div>
                            )}
                          </div>
                          <div className="text-right">
                            <div className="text-lg text-gray-900">${booking.amount}</div>
                            {booking.status === 'Upcoming' && (
                              <Button variant="outline" size="sm" className="mt-2">
                                Cancel
                              </Button>
                            )}
                          </div>
                        </div>
                        {booking.id !== bookingHistory[bookingHistory.length - 1].id && (
                          <Separator className="mt-4" />
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Settings Tab */}
              <TabsContent value="settings">
                <Card>
                  <CardHeader>
                    <CardTitle>Account Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="text-gray-900 mb-2">Notifications</h3>
                      <div className="space-y-3">
                        <label className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Email notifications</span>
                          <input type="checkbox" className="toggle" defaultChecked />
                        </label>
                        <label className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">SMS notifications</span>
                          <input type="checkbox" className="toggle" defaultChecked />
                        </label>
                        <label className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Booking reminders</span>
                          <input type="checkbox" className="toggle" defaultChecked />
                        </label>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="text-gray-900 mb-3">Security</h3>
                      <Button variant="outline" className="w-full justify-start">
                        Change Password
                      </Button>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="text-gray-900 mb-3">Danger Zone</h3>
                      <Button variant="destructive" className="w-full">
                        Delete Account
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
