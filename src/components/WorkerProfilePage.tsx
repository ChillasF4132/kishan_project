import { Star, MapPin, Clock, Award, CheckCircle, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

interface WorkerProfilePageProps {
  onBookNow: () => void;
  onBack: () => void;
}

export function WorkerProfilePage({ onBookNow, onBack }: WorkerProfilePageProps) {
  const worker = {
    id: 1,
    name: 'Rajesh Kumar',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    profession: 'Electrician',
    hourlyRate: 25,
    rating: 4.8,
    totalReviews: 127,
    experience: '8 years',
    location: 'New York, NY',
    skills: ['Residential Wiring', 'Commercial Installation', 'Electrical Repairs', 'Safety Inspection', 'LED Installation'],
    verified: true,
    completedJobs: 340,
    responseTime: '1 hour',
    bio: 'Licensed electrician with 8 years of experience in residential and commercial electrical work. Specializing in safe, efficient installations and repairs.',
    reviews: [
      { id: 1, name: 'Sarah Johnson', rating: 5, comment: 'Excellent work! Very professional and completed the job ahead of schedule.', date: '2 weeks ago' },
      { id: 2, name: 'Mike Chen', rating: 5, comment: 'Great electrician, fixed my wiring issues quickly and explained everything clearly.', date: '1 month ago' },
      { id: 3, name: 'Emma Davis', rating: 4, comment: 'Good service, punctual and knowledgeable. Would hire again.', date: '2 months ago' },
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-emerald-50 to-blue-50">
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <Button variant="ghost" onClick={onBack} className="text-teal-700">
            ← Back to Search
          </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Profile Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Worker Info Card */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="relative">
                    <Avatar className="w-32 h-32">
                      <AvatarImage src={worker.photo} alt={worker.name} />
                      <AvatarFallback>{worker.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    {worker.verified && (
                      <div className="absolute -bottom-2 -right-2 bg-teal-600 rounded-full p-2">
                        <Shield className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h1 className="text-gray-900 mb-1">{worker.name}</h1>
                        <p className="text-gray-600">{worker.profession}</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        <span className="text-gray-900">{worker.rating}</span>
                        <span className="text-sm text-gray-600">({worker.totalReviews} reviews)</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{worker.location}</span>
                      </div>
                      {worker.verified && (
                        <Badge className="bg-teal-100 text-teal-700 hover:bg-teal-100">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                    </div>

                    <p className="text-gray-700 mb-4">{worker.bio}</p>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-teal-50 rounded-lg p-3">
                        <div className="text-teal-700 mb-1">{worker.completedJobs}</div>
                        <div className="text-xs text-gray-600">Jobs Completed</div>
                      </div>
                      <div className="bg-emerald-50 rounded-lg p-3">
                        <div className="text-emerald-700 mb-1">{worker.experience}</div>
                        <div className="text-xs text-gray-600">Experience</div>
                      </div>
                      <div className="bg-blue-50 rounded-lg p-3">
                        <div className="text-blue-700 mb-1">{worker.responseTime}</div>
                        <div className="text-xs text-gray-600">Response Time</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Skills Section */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-5 h-5 text-teal-600" />
                  <h2 className="text-gray-900">Skills & Expertise</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {worker.skills.map((skill, idx) => (
                    <Badge key={idx} variant="outline" className="border-teal-300 text-teal-700">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Reviews Section */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-gray-900">Reviews ({worker.totalReviews})</h2>
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-gray-900">{worker.rating}</span>
                  </div>
                </div>
                <div className="space-y-6">
                  {worker.reviews.map((review) => (
                    <div key={review.id}>
                      <div className="flex items-start gap-3 mb-2">
                        <Avatar className="w-10 h-10">
                          <AvatarFallback>{review.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-gray-900">{review.name}</span>
                            <span className="text-sm text-gray-500">{review.date}</span>
                          </div>
                          <div className="flex gap-1 mb-2">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                          <p className="text-gray-600 text-sm">{review.comment}</p>
                        </div>
                      </div>
                      {review.id !== worker.reviews[worker.reviews.length - 1].id && (
                        <Separator className="mt-4" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="text-3xl text-gray-900 mb-1">
                    ${worker.hourlyRate}
                    <span className="text-lg text-gray-600">/hour</span>
                  </div>
                  <p className="text-sm text-gray-600">Starting rate</p>
                </div>
                
                <Button 
                  onClick={onBookNow}
                  className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 mb-4"
                  size="lg"
                >
                  Book Now
                </Button>

                <Separator className="my-4" />

                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>Usually responds in {worker.responseTime}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <CheckCircle className="w-4 h-4" />
                    <span>Background verified</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Shield className="w-4 h-4" />
                    <span>Licensed & Insured</span>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="bg-teal-50 border border-teal-200 rounded-lg p-3 text-sm text-teal-800">
                  <p className="mb-1">💰 No upfront payment needed</p>
                  <p>Only pay after the job is completed to your satisfaction.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
