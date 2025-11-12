import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, Download, Mail, Heart } from "lucide-react";

interface DonorInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
}

interface DonationItem {
  id: string;
  fundLabel: string;
  amount: number;
  quantity: number;
  type: string;
}

interface DonationInfo {
  items: DonationItem[];
  totalAmount: number;
  date: string;
}

interface LocationState {
  donorInfo: DonorInfo;
  donationInfo: DonationInfo;
}

const ThankYouPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as LocationState;

  useEffect(() => {
    // Redirect to home if no donation data
    if (!state?.donorInfo || !state?.donationInfo) {
      navigate("/");
    }
  }, [state, navigate]);

  if (!state?.donorInfo || !state?.donationInfo) {
    return null;
  }

  const { donorInfo, donationInfo } = state;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full mb-4">
            <CheckCircle2 className="w-12 h-12 text-green-600 dark:text-green-500" />
          </div>
          <h1 className="text-4xl font-bold mb-4 text-foreground">Thank You for Your Donation!</h1>
          <p className="text-xl text-muted-foreground">
            Your generosity will make a real difference in the lives of children in need.
          </p>
        </div>

        {/* Donation Summary */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-primary" />
              Donation Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {donationInfo.items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <div>
                    <p className="font-medium">{item.fundLabel}</p>
                    <p className="text-muted-foreground text-xs">
                      {item.type === "monthly" ? "Monthly" : "One-time"} × {item.quantity}
                    </p>
                  </div>
                  <p className="font-medium">₹{(item.amount * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>

            <Separator />

            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold">Total Amount</span>
              <span className="text-2xl font-bold text-primary">₹{donationInfo.totalAmount.toLocaleString()}</span>
            </div>

            <div className="text-sm text-muted-foreground">
              <p>Date: {donationInfo.date}</p>
            </div>
          </CardContent>
        </Card>

        {/* Donor Information */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-primary" />
              Donor Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground mb-1">Name</p>
                <p className="font-medium">{donorInfo.firstName} {donorInfo.lastName}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Email</p>
                <p className="font-medium">{donorInfo.email}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Phone</p>
                <p className="font-medium">{donorInfo.phone}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Address</p>
                <p className="font-medium">{donorInfo.address}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>What Happens Next?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 text-xs font-bold">
                1
              </div>
              <div>
                <p className="font-medium">Email Confirmation</p>
                <p className="text-muted-foreground">You'll receive a confirmation email at {donorInfo.email} with your donation receipt.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 text-xs font-bold">
                2
              </div>
              <div>
                <p className="font-medium">Tax Receipt</p>
                <p className="text-muted-foreground">Your 80G tax exemption certificate will be sent within 3-5 business days.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 text-xs font-bold">
                3
              </div>
              <div>
                <p className="font-medium">Impact Updates</p>
                <p className="text-muted-foreground">We'll keep you updated on how your donation is making a difference.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="outline" size="lg" className="gap-2">
            <Download className="w-4 h-4" />
            Download Receipt
          </Button>
          <Button variant="hero" size="lg" onClick={() => navigate("/")}>
            Return to Home
          </Button>
        </div>

        {/* Share Section */}
        <Card className="mt-8 bg-gradient-to-br from-primary/10 to-secondary/10">
          <CardContent className="text-center py-8">
            <h3 className="text-xl font-bold mb-2">Share Your Good Deed</h3>
            <p className="text-muted-foreground mb-4">
              Inspire others to make a difference by sharing your donation.
            </p>
            <div className="flex gap-3 justify-center">
              <Button variant="outline" size="sm">Share on Facebook</Button>
              <Button variant="outline" size="sm">Share on Twitter</Button>
              <Button variant="outline" size="sm">Share on WhatsApp</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default ThankYouPage;
