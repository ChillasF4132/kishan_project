import { useState } from 'react';
import { CreditCard, Smartphone, Banknote, Shield, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Separator } from './ui/separator';

interface PaymentScreenProps {
  amount: number;
  workerName: string;
  onComplete: () => void;
  onBack: () => void;
}

export function PaymentScreen({ amount, workerName, onComplete, onBack }: PaymentScreenProps) {
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');

  const handlePayment = () => {
    if (paymentMethod === 'cash') {
      onComplete();
      return;
    }

    if (paymentMethod === 'upi' && !upiId) {
      alert('Please enter your UPI ID');
      return;
    }

    if (paymentMethod === 'card' && (!cardNumber || !cardExpiry || !cardCvv || !cardName)) {
      alert('Please fill in all card details');
      return;
    }

    // Simulate payment processing
    alert('Payment processing... This is a demo payment.');
    setTimeout(() => {
      onComplete();
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-emerald-50 to-blue-50">
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <Button variant="ghost" onClick={onBack} className="text-teal-700">
            ← Back to Booking
          </Button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="text-center mb-8">
          <h1 className="text-gray-900 mb-2">Complete Payment</h1>
          <p className="text-gray-600">
            Secure payment for {workerName}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Payment Method Selection */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Select Payment Method</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-4">
                  {/* UPI Payment */}
                  <div className={`border rounded-lg p-4 cursor-pointer transition-all ${paymentMethod === 'upi' ? 'border-teal-600 bg-teal-50' : 'border-gray-200'}`}>
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem value="upi" id="upi" />
                      <Label htmlFor="upi" className="flex items-center gap-2 cursor-pointer flex-1">
                        <Smartphone className="w-5 h-5 text-purple-600" />
                        <span>UPI (Google Pay, PhonePe, Paytm)</span>
                      </Label>
                    </div>
                    {paymentMethod === 'upi' && (
                      <div className="mt-4 space-y-3">
                        <div className="space-y-2">
                          <Label htmlFor="upi-id">UPI ID</Label>
                          <Input
                            id="upi-id"
                            type="text"
                            placeholder="username@upi"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                          />
                        </div>
                        <div className="flex gap-2">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Google_Pay_Logo_%282020%29.svg/512px-Google_Pay_Logo_%282020%29.svg.png" alt="Google Pay" className="h-8 object-contain" />
                          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Paytm_logo.svg/512px-Paytm_logo.svg.png" alt="Paytm" className="h-8 object-contain" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Payment */}
                  <div className={`border rounded-lg p-4 cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-teal-600 bg-teal-50' : 'border-gray-200'}`}>
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                        <CreditCard className="w-5 h-5 text-blue-600" />
                        <span>Credit / Debit Card</span>
                      </Label>
                    </div>
                    {paymentMethod === 'card' && (
                      <div className="mt-4 space-y-3">
                        <div className="space-y-2">
                          <Label htmlFor="card-number">Card Number</Label>
                          <Input
                            id="card-number"
                            type="text"
                            placeholder="1234 5678 9012 3456"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            maxLength={19}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="card-name">Cardholder Name</Label>
                          <Input
                            id="card-name"
                            type="text"
                            placeholder="John Doe"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-2">
                            <Label htmlFor="card-expiry">Expiry Date</Label>
                            <Input
                              id="card-expiry"
                              type="text"
                              placeholder="MM/YY"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              maxLength={5}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="card-cvv">CVV</Label>
                            <Input
                              id="card-cvv"
                              type="password"
                              placeholder="123"
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value)}
                              maxLength={3}
                            />
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/512px-Visa_Inc._logo.svg.png" alt="Visa" className="h-8 object-contain" />
                          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/512px-Mastercard-logo.svg.png" alt="Mastercard" className="h-8 object-contain" />
                          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/American_Express_logo_%282018%29.svg/512px-American_Express_logo_%282018%29.svg.png" alt="Amex" className="h-8 object-contain" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Cash Payment */}
                  <div className={`border rounded-lg p-4 cursor-pointer transition-all ${paymentMethod === 'cash' ? 'border-teal-600 bg-teal-50' : 'border-gray-200'}`}>
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem value="cash" id="cash" />
                      <Label htmlFor="cash" className="flex items-center gap-2 cursor-pointer flex-1">
                        <Banknote className="w-5 h-5 text-green-600" />
                        <span>Cash on Completion</span>
                      </Label>
                    </div>
                    {paymentMethod === 'cash' && (
                      <p className="mt-3 text-sm text-gray-600 ml-7">
                        Pay the worker directly in cash after the service is completed to your satisfaction.
                      </p>
                    )}
                  </div>
                </RadioGroup>

                <Separator className="my-6" />

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Shield className="w-4 h-4 text-teal-600" />
                  <span>Your payment information is secure and encrypted</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle>Payment Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Service Amount</span>
                    <span className="text-gray-900">${(amount * 0.9).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Service Fee</span>
                    <span className="text-gray-900">${(amount * 0.1).toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between">
                      <span className="text-gray-900">Total Amount</span>
                      <span className="text-2xl text-teal-700">${amount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={handlePayment}
                  className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700"
                  size="lg"
                >
                  {paymentMethod === 'cash' ? 'Confirm Booking' : 'Pay Now'}
                </Button>

                <div className="space-y-2 text-xs text-gray-600">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                    <span>100% secure payment</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                    <span>Instant booking confirmation</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                    <span>24/7 customer support</span>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800">
                  <p className="mb-1">⚠️ Cancellation Policy</p>
                  <p className="text-xs">
                    Free cancellation up to 24 hours before the scheduled service.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
