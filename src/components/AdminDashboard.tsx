import { useState } from 'react';
import { Users, Briefcase, Calendar, DollarSign, TrendingUp, Search, FileText, CheckCircle, XCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle 
} from './ui/alert-dialog';

interface AdminDashboardProps {
  onLogout: () => void;
}

export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [selectedWorker, setSelectedWorker] = useState<any>(null);
  const [showVerificationDialog, setShowVerificationDialog] = useState(false);

  const stats = [
    { label: 'Total Users', value: '2,543', change: '+12%', icon: Users, color: 'teal' },
    { label: 'Total Workers', value: '1,234', change: '+8%', icon: Briefcase, color: 'emerald' },
    { label: 'Total Bookings', value: '8,421', change: '+23%', icon: Calendar, color: 'blue' },
    { label: 'Revenue', value: '$127,350', change: '+18%', icon: DollarSign, color: 'purple' },
  ];

  const recentUsers = [
    { id: 1, name: 'Sarah Johnson', email: 'sarah@example.com', joined: '2025-10-10', bookings: 5 },
    { id: 2, name: 'Mike Chen', email: 'mike@example.com', joined: '2025-10-09', bookings: 3 },
    { id: 3, name: 'Emma Davis', email: 'emma@example.com', joined: '2025-10-08', bookings: 7 },
    { id: 4, name: 'John Smith', email: 'john@example.com', joined: '2025-10-07', bookings: 2 },
  ];

  const recentWorkers = [
    { id: 1, name: 'Rajesh Kumar', profession: 'Electrician', rating: 4.8, jobs: 340, status: 'Active', verified: true, email: 'rajesh@example.com', pan: 'ABCDE1234F', experience: '8 years' },
    { id: 2, name: 'Michael Brown', profession: 'Plumber', rating: 4.6, jobs: 256, status: 'Active', verified: true, email: 'michael@example.com', pan: 'FGHIJ5678K', experience: '6 years' },
    { id: 3, name: 'David Lee', profession: 'Carpenter', rating: 4.9, jobs: 412, status: 'Active', verified: true, email: 'david@example.com', pan: 'KLMNO9012P', experience: '10 years' },
    { id: 4, name: 'James Wilson', profession: 'Painter', rating: 4.5, jobs: 189, status: 'Inactive', verified: false, email: 'james@example.com', pan: 'PQRST3456U', experience: '5 years' },
  ];

  const pendingVerifications = [
    { id: 1, name: 'Carlos Rodriguez', profession: 'Helper', email: 'carlos@example.com', pan: 'UVWXY7890Z', experience: '3 years', submittedDate: '2025-10-14', documents: ['ID Proof', 'Certificate'] },
    { id: 2, name: 'Ahmed Hassan', profession: 'Labour', email: 'ahmed@example.com', pan: 'ABCDE1111F', experience: '4 years', submittedDate: '2025-10-13', documents: ['ID Proof'] },
    { id: 3, name: 'Maria Garcia', profession: 'Painter', email: 'maria@example.com', pan: 'FGHIJ2222K', experience: '7 years', submittedDate: '2025-10-12', documents: ['ID Proof', 'Certificate', 'Portfolio'] },
  ];

  const handleVerifyWorker = (worker: any) => {
    setSelectedWorker(worker);
    setShowVerificationDialog(true);
  };

  const handleApprove = () => {
    alert(`Worker ${selectedWorker.name} has been verified and approved!`);
    setShowVerificationDialog(false);
    setSelectedWorker(null);
  };

  const handleReject = () => {
    const reason = prompt('Please provide a reason for rejection:');
    if (reason) {
      alert(`Worker ${selectedWorker.name} has been rejected. Reason: ${reason}`);
      setShowVerificationDialog(false);
      setSelectedWorker(null);
    }
  };

  const recentBookings = [
    { id: 1, user: 'Sarah Johnson', worker: 'Rajesh Kumar', service: 'Electrical Repair', date: '2025-10-15', amount: 75, status: 'Completed' },
    { id: 2, user: 'Mike Chen', worker: 'Michael Brown', service: 'Plumbing', date: '2025-10-14', amount: 120, status: 'Completed' },
    { id: 3, user: 'Emma Davis', worker: 'David Lee', service: 'Carpentry', date: '2025-10-16', amount: 200, status: 'Upcoming' },
    { id: 4, user: 'John Smith', worker: 'James Wilson', service: 'Painting', date: '2025-10-13', amount: 150, status: 'Cancelled' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-emerald-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-gray-900">Admin Dashboard</h1>
          <Button variant="outline" onClick={onLogout} className="text-red-600 border-red-300 hover:bg-red-50">
            Logout
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <Card key={idx}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                  </div>
                  <div className="flex items-center gap-1 text-green-600 text-sm">
                    <TrendingUp className="w-4 h-4" />
                    {stat.change}
                  </div>
                </div>
                <div className="text-2xl text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="users" className="space-y-6">
          <TabsList>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="workers">Workers</TabsTrigger>
            <TabsTrigger value="verification">Pending Verification</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>User Management</CardTitle>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input placeholder="Search users..." className="pl-10 w-64" />
                    </div>
                    <Button className="bg-teal-600 hover:bg-teal-700">Add User</Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Joined Date</TableHead>
                      <TableHead>Bookings</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{new Date(user.joined).toLocaleDateString()}</TableCell>
                        <TableCell>{user.bookings}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">View</Button>
                            <Button variant="ghost" size="sm" className="text-red-600">Delete</Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Workers Tab */}
          <TabsContent value="workers">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Worker Management</CardTitle>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input placeholder="Search workers..." className="pl-10 w-64" />
                    </div>
                    <Button className="bg-teal-600 hover:bg-teal-700">Add Worker</Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Profession</TableHead>
                      <TableHead>Rating</TableHead>
                      <TableHead>Jobs Completed</TableHead>
                      <TableHead>Verified</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentWorkers.map((worker) => (
                      <TableRow key={worker.id}>
                        <TableCell>{worker.name}</TableCell>
                        <TableCell>{worker.profession}</TableCell>
                        <TableCell>{worker.rating} ⭐</TableCell>
                        <TableCell>{worker.jobs}</TableCell>
                        <TableCell>
                          {worker.verified ? (
                            <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Verified
                            </Badge>
                          ) : (
                            <Badge variant="secondary">
                              Not Verified
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge variant={worker.status === 'Active' ? 'default' : 'secondary'}>
                            {worker.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">View</Button>
                            <Button variant="ghost" size="sm">Edit</Button>
                            <Button variant="ghost" size="sm" className="text-red-600">Delete</Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Booking Management</CardTitle>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input placeholder="Search bookings..." className="pl-10 w-64" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Worker</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentBookings.map((booking) => (
                      <TableRow key={booking.id}>
                        <TableCell>{booking.user}</TableCell>
                        <TableCell>{booking.worker}</TableCell>
                        <TableCell>{booking.service}</TableCell>
                        <TableCell>{new Date(booking.date).toLocaleDateString()}</TableCell>
                        <TableCell>${booking.amount}</TableCell>
                        <TableCell>
                          <Badge 
                            variant={
                              booking.status === 'Completed' ? 'default' : 
                              booking.status === 'Upcoming' ? 'secondary' : 
                              'destructive'
                            }
                          >
                            {booking.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">View</Button>
                            <Button variant="ghost" size="sm" className="text-red-600">Cancel</Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Verification Dialog */}
      <AlertDialog open={showVerificationDialog} onOpenChange={setShowVerificationDialog}>
        <AlertDialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <AlertDialogHeader>
            <AlertDialogTitle>Worker Verification Review</AlertDialogTitle>
            <AlertDialogDescription>
              Review the worker's information and documents before approving
            </AlertDialogDescription>
          </AlertDialogHeader>
          
          {selectedWorker && (
            <div className="space-y-4 my-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Name</p>
                  <p className="text-gray-900">{selectedWorker.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Profession</p>
                  <p className="text-gray-900">{selectedWorker.profession}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Email</p>
                  <p className="text-gray-900">{selectedWorker.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">PAN Number</p>
                  <p className="text-gray-900 font-mono">{selectedWorker.pan}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Experience</p>
                  <p className="text-gray-900">{selectedWorker.experience}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Submitted Date</p>
                  <p className="text-gray-900">{new Date(selectedWorker.submittedDate).toLocaleDateString()}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-2">Submitted Documents</p>
                <div className="flex flex-wrap gap-2">
                  {selectedWorker.documents.map((doc: string, idx: number) => (
                    <Badge key={idx} variant="outline" className="text-sm py-1.5">
                      <FileText className="w-4 h-4 mr-2" />
                      {doc}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-sm text-amber-800">
                  ⚠️ Please verify all documents before approving. Approved workers will be able to accept job requests.
                </p>
              </div>
            </div>
          )}

          <AlertDialogFooter className="flex gap-2 sm:gap-2">
            <AlertDialogCancel onClick={() => setShowVerificationDialog(false)}>
              Cancel
            </AlertDialogCancel>
            <Button variant="destructive" onClick={handleReject}>
              <XCircle className="w-4 h-4 mr-2" />
              Reject
            </Button>
            <AlertDialogAction 
              onClick={handleApprove} 
              className="bg-green-600 hover:bg-green-700"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Approve & Verify
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
