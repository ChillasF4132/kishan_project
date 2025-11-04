import { useState } from 'react';
import { Home, Users, Shield, Clock, Star, CheckCircle, Sparkles, Heart } from 'lucide-react';
import { LoginForm } from './components/LoginForm';
import { SignUpForm } from './components/SignUpForm';
import { UserDashboard } from './components/UserDashboard';
import { WorkerDashboard } from './components/WorkerDashboard';
import { WorkerVerificationScreen } from './components/WorkerVerificationScreen';
import { WorkerProfilePage } from './components/WorkerProfilePage';
import { BookingScreen } from './components/BookingScreen';
import { PaymentScreen } from './components/PaymentScreen';
import { UserProfileScreen } from './components/UserProfileScreen';
import { AdminDashboard } from './components/AdminDashboard';
import { Button } from './components/ui/button';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';

type Screen = 
  | 'landing' 
  | 'auth' 
  | 'userDashboard'
  | 'workerDashboard'
  | 'workerVerification'
  | 'workerProfile' 
  | 'booking' 
  | 'payment' 
  | 'userProfile' 
  | 'adminDashboard'
  | 'success';

type UserType = 'user' | 'worker' | 'admin' | null;

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [userType, setUserType] = useState<UserType>(null);
  const [userName, setUserName] = useState('Sarah Johnson');
  const [isWorkerVerified, setIsWorkerVerified] = useState(false);

  const handleGetStarted = () => {
    setAuthMode('signup');
    setCurrentScreen('auth');
  };

  const handleLogin = () => {
    setAuthMode('login');
    setCurrentScreen('auth');
  };

  const handleAuthSuccess = (type: UserType, name: string) => {
    setUserType(type);
    setUserName(name);
    
    if (type === 'admin') {
      setCurrentScreen('adminDashboard');
    } else if (type === 'worker') {
      setCurrentScreen('workerDashboard');
      // Simulate checking if worker is verified (in real app, this would come from backend)
      setIsWorkerVerified(false);
    } else {
      setCurrentScreen('userDashboard');
    }
  };

  const handleLogout = () => {
    setUserType(null);
    setUserName('');
    setIsWorkerVerified(false);
    setCurrentScreen('landing');
  };

  const handleVerificationSubmit = () => {
    setCurrentScreen('workerDashboard');
  };

  const handleWorkerClick = () => {
    setCurrentScreen('workerProfile');
  };

  const handleBookNow = () => {
    setCurrentScreen('booking');
  };

  const handleConfirmBooking = () => {
    setCurrentScreen('payment');
  };

  const handlePaymentComplete = () => {
    setCurrentScreen('success');
  };

  const handleProfileClick = () => {
    setCurrentScreen('userProfile');
  };

  // Success Screen
  if (currentScreen === 'success') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-emerald-50 to-blue-50 flex items-center justify-center px-6">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-gray-900 mb-4">Booking Confirmed!</h1>
          <p className="text-gray-600 mb-8">
            Your booking has been successfully confirmed. The worker will contact you shortly.
          </p>
          <div className="space-y-3">
            <Button 
              onClick={() => setCurrentScreen('userDashboard')}
              className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700"
            >
              Back to Dashboard
            </Button>
            <Button 
              variant="outline"
              onClick={handleProfileClick}
              className="w-full"
            >
              View My Bookings
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Admin Dashboard
  if (currentScreen === 'adminDashboard') {
    return <AdminDashboard onLogout={handleLogout} />;
  }

  // User Profile Screen
  if (currentScreen === 'userProfile') {
    return (
      <UserProfileScreen 
        onLogout={handleLogout}
        onBack={() => setCurrentScreen('userDashboard')}
      />
    );
  }

  // Payment Screen
  if (currentScreen === 'payment') {
    return (
      <PaymentScreen
        amount={55}
        workerName="Rajesh Kumar"
        onComplete={handlePaymentComplete}
        onBack={() => setCurrentScreen('booking')}
      />
    );
  }

  // Booking Screen
  if (currentScreen === 'booking') {
    return (
      <BookingScreen
        workerName="Rajesh Kumar"
        workerProfession="Electrician"
        hourlyRate={25}
        onConfirm={handleConfirmBooking}
        onBack={() => setCurrentScreen('workerProfile')}
      />
    );
  }

  // Worker Profile
  if (currentScreen === 'workerProfile') {
    return (
      <WorkerProfilePage 
        onBookNow={handleBookNow}
        onBack={() => setCurrentScreen('userDashboard')}
      />
    );
  }

  // Worker Verification Screen
  if (currentScreen === 'workerVerification') {
    return (
      <WorkerVerificationScreen
        onSubmit={handleVerificationSubmit}
        onBack={() => setCurrentScreen('workerDashboard')}
      />
    );
  }

  // Worker Dashboard
  if (currentScreen === 'workerDashboard') {
    return (
      <WorkerDashboard
        workerName={userName}
        isVerified={isWorkerVerified}
        onVerifyClick={() => setCurrentScreen('workerVerification')}
        onProfileClick={handleProfileClick}
        onLogout={handleLogout}
      />
    );
  }

  // User Dashboard (after login)
  if (currentScreen === 'userDashboard') {
    return (
      <UserDashboard
        userName={userName}
        onWorkerClick={handleWorkerClick}
        onProfileClick={handleProfileClick}
        onLogout={handleLogout}
      />
    );
  }

  // Auth Screen (Login/Signup)
  if (currentScreen === 'auth') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-emerald-50 to-blue-50">
        <nav className="px-6 py-4 bg-white/80 backdrop-blur-sm shadow-sm">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <Home className="w-6 h-6 text-white" />
              </div>
              <span className="text-teal-700">WorkMate</span>
            </div>
            <Button 
              variant="ghost" 
              onClick={() => setCurrentScreen('landing')}
              className="text-teal-700"
            >
              Back to Home
            </Button>
          </div>
        </nav>
        
        <div className="flex items-center justify-center px-4 py-12">
          {authMode === 'login' ? (
            <LoginForm 
              onSwitchToSignUp={() => setAuthMode('signup')}
              onSuccess={handleAuthSuccess}
            />
          ) : (
            <SignUpForm 
              onSwitchToLogin={() => setAuthMode('login')}
              onSuccess={handleAuthSuccess}
            />
          )}
        </div>
      </div>
    );
  }

  // Landing Page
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
          <div className="flex gap-3">
            <Button variant="ghost" onClick={handleLogin} className="text-teal-700">
              Login
            </Button>
            <Button onClick={handleGetStarted} className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700">
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-2 rounded-full mb-4">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm">Trusted by 10,000+ families</span>
            </div>
            <h1 className="text-gray-900 mb-4">
              Find Skilled Household Workers Near You
            </h1>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto mb-6">
              Connect with verified, professional household workers for carpentry, electrical work, plumbing, painting, and more. 
              WorkMate makes it easy to find reliable help for your home repairs and maintenance.
            </p>
            <div className="flex items-center justify-center gap-6 mb-8">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-teal-200 border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-emerald-200 border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-blue-200 border-2 border-white"></div>
                </div>
                <span className="text-sm text-gray-600">1000+ verified workers</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="text-gray-900">4.8/5</span>
                <span className="text-sm text-gray-600">(2,500 reviews)</span>
              </div>
            </div>
          </div>

          {/* Image and CTA Section */}
          <div className="flex flex-col items-center gap-8">
            <div className="relative max-w-2xl w-full">
              <div className="absolute -top-4 -right-4 w-48 h-48 bg-teal-200 rounded-full blur-3xl opacity-30"></div>
              <div className="absolute -bottom-4 -left-4 w-48 h-48 bg-emerald-200 rounded-full blur-3xl opacity-30"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1642006953665-4046190641ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjB3b3JrZXIlMjB0b29sc3xlbnwxfHx8fDE3NjAzNDc3OTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Professional household service"
                className="rounded-2xl shadow-2xl w-full relative z-10"
              />
            </div>
            
            {/* Quick Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={handleGetStarted} className="bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 shadow-lg">
                Find Workers
              </Button>
              <Button size="lg" variant="outline" onClick={handleGetStarted} className="border-2 border-teal-600 text-teal-700 hover:bg-teal-50">
                Join as Worker
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="px-6 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-4">Popular Services</h2>
            <p className="text-gray-600">
              Find the perfect household worker for any task
            </p>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { icon: '🔨', name: 'Carpenter', count: '280+ workers' },
              { icon: '⚡', name: 'Electrician', count: '320+ workers' },
              { icon: '🔧', name: 'Plumber', count: '290+ workers' },
              { icon: '🎨', name: 'Painter', count: '260+ workers' },
              { icon: '👷', name: 'Helper', count: '450+ workers' },
              { icon: '💪', name: 'Labour', count: '380+ workers' },
            ].map((service, idx) => (
              <div key={idx} className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-all hover:border-teal-300 cursor-pointer group">
                <div className="text-4xl mb-3">{service.icon}</div>
                <h3 className="text-gray-900 mb-2 group-hover:text-teal-700 transition-colors">{service.name}</h3>
                <p className="text-sm text-gray-500">{service.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-6 py-16 bg-gradient-to-br from-teal-50 to-emerald-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-4">How WorkMate Works</h2>
            <p className="text-gray-600">
              Get started in three simple steps
            </p>
          </div>
          <Tabs defaultValue="users" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="users">For Users</TabsTrigger>
              <TabsTrigger value="workers">For Workers</TabsTrigger>
            </TabsList>
            <TabsContent value="users">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mb-4">
                    <span className="text-teal-700">1</span>
                  </div>
                  <h3 className="text-gray-900 mb-3">Post Your Need</h3>
                  <p className="text-gray-600">
                    Describe what repair or maintenance work you need and when you need it.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                    <span className="text-emerald-700">2</span>
                  </div>
                  <h3 className="text-gray-900 mb-3">Choose a Worker</h3>
                  <p className="text-gray-600">
                    Browse profiles, read reviews, and select the best match for you.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                    <span className="text-blue-700">3</span>
                  </div>
                  <h3 className="text-gray-900 mb-3">Get It Done</h3>
                  <p className="text-gray-600">
                    Enjoy quality workmanship and rate your experience.
                  </p>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="workers">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mb-4">
                    <span className="text-teal-700">1</span>
                  </div>
                  <h3 className="text-gray-900 mb-3">Create Profile</h3>
                  <p className="text-gray-600">
                    Sign up and showcase your skills, experience, and availability.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                    <span className="text-emerald-700">2</span>
                  </div>
                  <h3 className="text-gray-900 mb-3">Get Verified</h3>
                  <p className="text-gray-600">
                    Complete our verification process to build trust with clients.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                    <span className="text-blue-700">3</span>
                  </div>
                  <h3 className="text-gray-900 mb-3">Start Earning</h3>
                  <p className="text-gray-600">
                    Accept jobs, work on your schedule, and get paid securely.
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-4">Why Choose WorkMate?</h2>
            <p className="text-gray-600">
              We make finding skilled household workers safe, simple, and reliable
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-100 to-teal-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-teal-700" />
              </div>
              <h3 className="text-gray-900 mb-2">Verified Workers</h3>
              <p className="text-gray-600 text-sm">
                All workers undergo background checks and skill verification
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-emerald-700" />
              </div>
              <h3 className="text-gray-900 mb-2">Flexible Scheduling</h3>
              <p className="text-gray-600 text-sm">
                Book skilled workers at times that work for your schedule
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-blue-700" />
              </div>
              <h3 className="text-gray-900 mb-2">Rated & Reviewed</h3>
              <p className="text-gray-600 text-sm">
                Read real reviews from verified customers
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-purple-700" />
              </div>
              <h3 className="text-gray-900 mb-2">Satisfaction Guaranteed</h3>
              <p className="text-gray-600 text-sm">
                Money-back guarantee if you're not satisfied
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-16 bg-gradient-to-br from-teal-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-4">What Our Users Say</h2>
            <p className="text-gray-600">
              Join thousands of happy customers and workers
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                role: 'Homeowner',
                text: 'WorkMate helped me find an excellent electrician for my home. The booking process was so easy and the work was professional!',
                rating: 5,
              },
              {
                name: 'Rajesh Kumar',
                role: 'Carpenter',
                text: 'I love working through WorkMate. It gives me flexibility and connects me with great clients who respect my skills.',
                rating: 5,
              },
              {
                name: 'David Chen',
                role: 'Homeowner',
                text: 'Found a reliable plumber through WorkMate who fixed my issues quickly. The platform makes it so easy to hire skilled workers!',
                rating: 5,
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">{testimonial.text}</p>
                <div>
                  <p className="text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-gradient-to-r from-teal-600 to-emerald-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-teal-50 mb-8 text-lg">
            Join WorkMate today and experience the easiest way to find skilled household workers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={handleGetStarted} className="bg-white text-teal-700 hover:bg-gray-50">
              Find Workers
            </Button>
            <Button size="lg" onClick={handleGetStarted} variant="outline" className="border-white text-white hover:bg-white/10">
              Become a Worker
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-lg flex items-center justify-center">
                  <Home className="w-5 h-5 text-white" />
                </div>
                <span>WorkMate</span>
              </div>
              <p className="text-gray-400 text-sm">
                Connecting homeowners with skilled household workers since 2024.
              </p>
            </div>
            <div>
              <h4 className="mb-4">For Users</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Find Workers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Safety</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">For Workers</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Become a Worker</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Worker Benefits</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Resources</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
            <p>© 2025 WorkMate. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
