import { useState } from 'react';
import { Home, User as UserIcon, LogOut, Calendar, DollarSign, Star, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface WorkerDashboardProps {
  workerName: string;
  isVerified: boolean;
  onVerifyClick: () => void;
  onProfileClick: () => void;
  onLogout: () => void;
}

export function WorkerDashboard({ workerName, isVerified, onVerifyClick, onProfileClick, onLogout }: WorkerDashboardProps) {
  const jobRequests = [
    { id: 1, user: 'Sarah Johnson', service: 'Electrical Repair', date: '2025-10-16', time: '10:00 AM', location: 'New York, NY', budget: 75, status: 'Pending' },
    { id: 2, user: 'Mike Chen', service: 'Wiring Installation', date: '2025-10-17', time: '2:00 PM', location: 'Brooklyn, NY', budget: 150, status: 'Pending' },
    { id: 3, user: 'Emma Davis', service: 'Light Fixture', date: '2025-10-18', time: '9:00 AM', location: 'Queens, NY', budget: 50, status: 'Pending' },
  ];

  const upcomingJobs = [
    { id: 1, user: 'John Smith', service: 'Electrical Repair', date: '2025-10-15', time: '3:00 PM', location: 'Manhattan, NY', payment: 100 },
  ];

  const completedJobs = [
    { id: 1, user: 'Alice Brown', service: 'Home Rewiring', date: '2025-10-10', payment: 200, rating: 5 },
    { id: 2, user: 'Bob Wilson', service: 'Circuit Repair', date: '2025-10-08', payment: 85, rating: 5 },
    { id: 3, user: 'Carol Davis', service: 'Outlet Installation', date: '2025-10-05', payment: 60, rating: 4 },
  ];

  const stats = {
    totalEarnings: 2450,
    completedJobs: 45,
    rating: 4.8,
    responseRate: 95,
  };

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
            <span className="text-gray-700">Welcome, {workerName}!</span>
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

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Verification Alert */}
        {!isVerified && (
          <Card className="mb-6 border-amber-300 bg-amber-50">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="text-amber-900 mb-2">Account Not Verified</h3>
                  <p className="text-amber-800 text-sm mb-4">
                    Your account is pending verification. Complete your verification to start receiving job requests and increase your visibility.
                  </p>
                  <Button onClick={onVerifyClick} className="bg-amber-600 hover:bg-amber-700">
                    Complete Verification
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-teal-700" />
                </div>
              </div>
              <div className="text-2xl text-gray-900 mb-1">${stats.totalEarnings}</div>
              <div className="text-sm text-gray-600">Total Earnings</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-emerald-700" />
                </div>
              </div>
              <div className="text-2xl text-gray-900 mb-1">{stats.completedJobs}</div>
              <div className="text-sm text-gray-600">Completed Jobs</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Star className="w-6 h-6 text-blue-700" />
                </div>
              </div>
              <div className="text-2xl text-gray-900 mb-1">{stats.rating} ⭐</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-purple-700" />
                </div>
              </div>
              <div className="text-2xl text-gray-900 mb-1">{stats.responseRate}%</div>
              <div className="text-sm text-gray-600">Response Rate</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* New Job Requests */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>New Job Requests</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {jobRequests.length > 0 ? (
                  jobRequests.map((job) => (
                    <div key={job.id} className="border border-gray-200 rounded-lg p-4 hover:border-teal-300 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-gray-900 mb-1">{job.service}</h3>
                          <p className="text-sm text-gray-600">Requested by {job.user}</p>
                        </div>
                        <Badge variant="outline" className="border-amber-300 text-amber-700">
                          {job.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {new Date(job.date).toLocaleDateString()} at {job.time}
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4" />
                          ${job.budget}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-4">📍 {job.location}</p>
                      <div className="flex gap-2">
                        <Button className="flex-1 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700">
                          Accept Job
                        </Button>
                        <Button variant="outline" className="flex-1">
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                    <p>No new job requests at the moment</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Upcoming Jobs */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Upcoming Jobs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingJobs.length > 0 ? (
                  upcomingJobs.map((job) => (
                    <div key={job.id} className="border border-gray-200 rounded-lg p-4 bg-blue-50">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-gray-900 mb-1">{job.service}</h3>
                          <p className="text-sm text-gray-600">Client: {job.user}</p>
                        </div>
                        <Badge className="bg-blue-600">Confirmed</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {new Date(job.date).toLocaleDateString()} at {job.time}
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4" />
                          ${job.payment}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">📍 {job.location}</p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-6 text-gray-500">
                    <p className="text-sm">No upcoming jobs scheduled</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Completed Jobs */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Completed Jobs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {completedJobs.map((job) => (
                  <div key={job.id} className="border-b border-gray-100 pb-3 last:border-0">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <p className="text-sm text-gray-900">{job.service}</p>
                        <p className="text-xs text-gray-500">{job.user}</p>
                      </div>
                      <p className="text-sm text-gray-900">${job.payment}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-gray-500">{new Date(job.date).toLocaleDateString()}</p>
                      <div className="flex gap-0.5">
                        {[...Array(job.rating)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start" onClick={onProfileClick}>
                  <UserIcon className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="w-4 h-4 mr-2" />
                  Manage Schedule
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <DollarSign className="w-4 h-4 mr-2" />
                  View Earnings
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
