import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Heart, Plus } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useCart } from "@/contexts/CartContext";

const DonateWidget = () => {
  const { addItem } = useCart();
  const [donationType, setDonationType] = useState<"single" | "monthly">("single");
  const [selectedAmount, setSelectedAmount] = useState<number>(100);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [selectedFund, setSelectedFund] = useState<string>("general");

  const predefinedAmounts = [50, 100, 250, 500, 1000, 2500];

  const amountDescriptions: Record<number, string> = {
    50: "Provides 5 meals for children in need",
    100: "Supplies school materials for 2 students",
    250: "Covers medical checkup for 3 children",
    500: "Funds winter clothing for 5 children",
    1000: "Supports monthly education for 1 child",
    2500: "Provides clean water access for a family"
  };

  const funds = [
    { value: "general", label: "Where Most Needed" },
    { value: "orphan-sponsorship", label: "Orphan Sponsorship" },
    { value: "education", label: "Education Programs" },
    { value: "food-aid", label: "Food Aid" },
    { value: "water-aid", label: "Water Aid" },
    { value: "medical", label: "Medical Aid" },
    { value: "winter", label: "Winter Appeal" },
  ];

  const handleAmountClick = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value);
    if (value) {
      setSelectedAmount(parseFloat(value) || 0);
    }
  };

  const handleDonate = () => {
    const amount = customAmount ? parseFloat(customAmount) : selectedAmount;
    if (amount <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid donation amount.",
        variant: "destructive",
      });
      return;
    }

    const fund = funds.find((f) => f.value === selectedFund);
    
    addItem({
      amount,
      fund: selectedFund,
      fundLabel: fund?.label || "General Fund",
      type: donationType,
    });

    toast({
      title: "Added to Cart! 🙏",
      description: `₹${amount} ${donationType} donation to ${fund?.label} added.`,
    });

    // Reset form
    setCustomAmount("");
    setSelectedAmount(100);
  };

  return (
    <Card className="p-4 shadow-strong sticky top-24">
      <div className="flex items-center gap-2 mb-4">
        <Heart className="h-5 w-5 text-primary fill-primary" />
        <h3 className="text-lg font-bold">Quick Donate</h3>
      </div>

      {/* Donation Type Toggle */}
      <RadioGroup
        value={donationType}
        onValueChange={(value) => setDonationType(value as "single" | "monthly")}
        className="grid grid-cols-2 gap-2 mb-4"
      >
        <div>
          <RadioGroupItem value="single" id="single" className="peer sr-only" />
          <Label
            htmlFor="single"
            className="flex items-center justify-center rounded-lg border-2 border-muted bg-background px-2 py-2 hover:bg-accent cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 transition-smooth"
          >
            <span className="text-xs font-medium">Single</span>
          </Label>
        </div>
        <div>
          <RadioGroupItem value="monthly" id="monthly" className="peer sr-only" />
          <Label
            htmlFor="monthly"
            className="flex items-center justify-center rounded-lg border-2 border-muted bg-background px-2 py-2 hover:bg-accent cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 transition-smooth"
          >
            <span className="text-xs font-medium">Monthly</span>
          </Label>
        </div>
      </RadioGroup>

      {/* Predefined Amounts */}
      <div className="mb-4">
        <Label className="mb-2 block text-xs font-medium">Select Amount (₹)</Label>
        <div className="grid grid-cols-3 gap-2">
          {predefinedAmounts.map((amount) => (
            <Button
              key={amount}
              variant={selectedAmount === amount && !customAmount ? "default" : "outline"}
              onClick={() => handleAmountClick(amount)}
              className="h-9 text-xs transition-spring"
            >
              ₹{amount}
            </Button>
          ))}
        </div>
        {selectedAmount && !customAmount && amountDescriptions[selectedAmount] && (
          <p className="mt-2 text-xs text-muted-foreground text-center animate-fade-in">
            {amountDescriptions[selectedAmount]}
          </p>
        )}
      </div>

      {/* Custom Amount */}
      <div className="mb-4">
        <Label htmlFor="custom-amount" className="mb-1.5 block text-xs font-medium">
          Custom Amount
        </Label>
        <div className="relative">
          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">₹</span>
          <Input
            id="custom-amount"
            type="number"
            placeholder="Enter amount"
            value={customAmount}
            onChange={(e) => handleCustomAmountChange(e.target.value)}
            className="pl-7 h-9 text-sm"
          />
        </div>
      </div>

      {/* Select Fund */}
      <div className="mb-4">
        <Label className="mb-1.5 block text-xs font-medium">Select Fund</Label>
        <Select value={selectedFund} onValueChange={setSelectedFund}>
          <SelectTrigger className="h-9 text-sm">
            <SelectValue placeholder="Choose a fund" />
          </SelectTrigger>
          <SelectContent>
            {funds.map((fund) => (
              <SelectItem key={fund.value} value={fund.value} className="text-sm">
                {fund.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Donate Button */}
      <Button
        variant="hero"
        size="default"
        className="w-full"
        onClick={handleDonate}
      >
        <Plus className="h-4 w-4 mr-1.5" />
        Add to Donation
      </Button>

      {/* Trust Indicators */}
      <div className="mt-4 pt-4 border-t space-y-1.5">
        <p className="text-[10px] text-muted-foreground text-center">
          🔒 Secure Payment • 100% Tax Deductible
        </p>
        <p className="text-[10px] text-muted-foreground text-center">
          Your donation directly impacts lives
        </p>
      </div>
    </Card>
  );
};

export default DonateWidget;
