import { useState } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface WorkerVerificationScreenProps {
  onSubmit: () => void;
  onBack: () => void;
}

export function WorkerVerificationScreen({ onSubmit, onBack }: WorkerVerificationScreenProps) {
  const [email, setEmail] = useState('');
  const [panNumber, setPanNumber] = useState('');
  const [experience, setExperience] = useState('');
  const [profession, setProfession] = useState('');
  const [idProof, setIdProof] = useState<File | null>(null);
  const [certificate, setCertificate] = useState<File | null>(null);
  const [portfolio, setPortfolio] = useState<File | null>(null);
  const [bio, setBio] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setter: (file: File | null) => void) => {
    if (e.target.files && e.target.files[0]) {
      setter(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !panNumber || !experience || !profession || !idProof) {
      alert('Please fill in all required fields');
      return;
    }

    // Handle verification submission
    console.log({
      email,
      panNumber,
      experience,
      profession,
      idProof,
      certificate,
      portfolio,
      bio
    });

    alert('Verification documents submitted successfully! Our team will review and verify your account within 24-48 hours.');
    onSubmit();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-emerald-50 to-blue-50">
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <Button variant="ghost" onClick={onBack} className="text-teal-700">
            ← Back to Dashboard
          </Button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="text-center mb-8">
          <h1 className="text-gray-900 mb-2">Worker Verification</h1>
          <p className="text-gray-600">
            Complete your verification to start receiving job requests
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            {/* Personal Information */}
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>
                  Provide your contact and identification details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pan">PAN Number *</Label>
                  <Input
                    id="pan"
                    type="text"
                    placeholder="ABCDE1234F"
                    value={panNumber}
                    onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                    maxLength={10}
                    required
                  />
                  <p className="text-xs text-gray-500">Required for tax purposes and verification</p>
                </div>
              </CardContent>
            </Card>

            {/* Professional Information */}
            <Card>
              <CardHeader>
                <CardTitle>Professional Information</CardTitle>
                <CardDescription>
                  Tell us about your work experience and skills
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="profession">Profession *</Label>
                  <Select value={profession} onValueChange={setProfession} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your profession" />
                    </SelectTrigger>
                    <SelectContent>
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
                  <Label htmlFor="experience">Years of Experience *</Label>
                  <Select value={experience} onValueChange={setExperience} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select experience" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-1">Less than 1 year</SelectItem>
                      <SelectItem value="1-3">1-3 years</SelectItem>
                      <SelectItem value="3-5">3-5 years</SelectItem>
                      <SelectItem value="5-10">5-10 years</SelectItem>
                      <SelectItem value="10+">10+ years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Professional Bio</Label>
                  <Textarea
                    id="bio"
                    placeholder="Tell potential clients about your experience, skills, and what makes you stand out..."
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Document Upload */}
            <Card>
              <CardHeader>
                <CardTitle>Document Upload</CardTitle>
                <CardDescription>
                  Upload the required documents for verification (PDF, DOC, or DOCX only)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* ID Proof */}
                <div className="space-y-2">
                  <Label htmlFor="id-proof">
                    ID Proof (Aadhar, Passport, Driver's License) *
                  </Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-teal-400 transition-colors">
                    <input
                      id="id-proof"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => handleFileChange(e, setIdProof)}
                      className="hidden"
                      required
                    />
                    <label htmlFor="id-proof" className="cursor-pointer flex flex-col items-center">
                      {idProof ? (
                        <div className="flex items-center gap-2 text-teal-700">
                          <FileText className="w-6 h-6" />
                          <span className="text-sm">{idProof.name}</span>
                          <CheckCircle className="w-5 h-5" />
                        </div>
                      ) : (
                        <>
                          <Upload className="w-8 h-8 text-gray-400 mb-2" />
                          <span className="text-sm text-gray-600">Click to upload ID proof</span>
                          <span className="text-xs text-gray-500 mt-1">PDF, DOC, DOCX (Max 5MB)</span>
                        </>
                      )}
                    </label>
                  </div>
                </div>

                {/* Professional Certificate */}
                <div className="space-y-2">
                  <Label htmlFor="certificate">
                    Professional Certificate/License (Optional)
                  </Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-teal-400 transition-colors">
                    <input
                      id="certificate"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => handleFileChange(e, setCertificate)}
                      className="hidden"
                    />
                    <label htmlFor="certificate" className="cursor-pointer flex flex-col items-center">
                      {certificate ? (
                        <div className="flex items-center gap-2 text-teal-700">
                          <FileText className="w-6 h-6" />
                          <span className="text-sm">{certificate.name}</span>
                          <CheckCircle className="w-5 h-5" />
                        </div>
                      ) : (
                        <>
                          <Upload className="w-8 h-8 text-gray-400 mb-2" />
                          <span className="text-sm text-gray-600">Click to upload certificate</span>
                          <span className="text-xs text-gray-500 mt-1">PDF, DOC, DOCX (Max 5MB)</span>
                        </>
                      )}
                    </label>
                  </div>
                </div>

                {/* Portfolio/Work Samples */}
                <div className="space-y-2">
                  <Label htmlFor="portfolio">
                    Portfolio/Work Samples (Optional)
                  </Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-teal-400 transition-colors">
                    <input
                      id="portfolio"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => handleFileChange(e, setPortfolio)}
                      className="hidden"
                    />
                    <label htmlFor="portfolio" className="cursor-pointer flex flex-col items-center">
                      {portfolio ? (
                        <div className="flex items-center gap-2 text-teal-700">
                          <FileText className="w-6 h-6" />
                          <span className="text-sm">{portfolio.name}</span>
                          <CheckCircle className="w-5 h-5" />
                        </div>
                      ) : (
                        <>
                          <Upload className="w-8 h-8 text-gray-400 mb-2" />
                          <span className="text-sm text-gray-600">Click to upload portfolio</span>
                          <span className="text-xs text-gray-500 mt-1">PDF, DOC, DOCX (Max 10MB)</span>
                        </>
                      )}
                    </label>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Important Notice */}
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-800">
                    <p className="mb-2">
                      <strong>Verification Process:</strong>
                    </p>
                    <ul className="list-disc list-inside space-y-1 ml-2">
                      <li>Our team will review your documents within 24-48 hours</li>
                      <li>You'll receive an email notification once verified</li>
                      <li>All information is kept confidential and secure</li>
                      <li>False information may result in account suspension</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="flex gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={onBack}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700"
              >
                Submit for Verification
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
