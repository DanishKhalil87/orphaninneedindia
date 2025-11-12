import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

interface DonationPopupProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  defaultAmount?: number;
  fundId: string;
  type?: "appeal" | "sponsorship";
}

const DonationPopup = ({ 
  open, 
  onOpenChange, 
  title, 
  description, 
  defaultAmount = 50,
  fundId,
  type = "appeal"
}: DonationPopupProps) => {
  const { addItem } = useCart();
  const [donationType, setDonationType] = useState<"single" | "monthly">("single");
  const [amount, setAmount] = useState(defaultAmount);
  const [customAmount, setCustomAmount] = useState("");

  const handleAddToBasket = () => {
    const finalAmount = customAmount ? parseFloat(customAmount) : amount;
    
    if (isNaN(finalAmount) || finalAmount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    addItem({
      amount: finalAmount,
      fund: fundId,
      fundLabel: title,
      type: donationType
    });

    toast.success(`Added £${finalAmount} ${donationType} donation to basket`);
    onOpenChange(false);
    
    // Reset form
    setCustomAmount("");
    setAmount(defaultAmount);
    setDonationType("single");
  };

  const presetAmounts = type === "sponsorship" 
    ? [30, 50, 75, 100] 
    : [25, 50, 100, 250];

  const amountDescriptions: Record<number, string> = {
    25: "Provides meals for a child for a week",
    30: "Monthly support for basic needs",
    50: "Covers education materials for a month",
    75: "Includes medical care support",
    100: "Full monthly sponsorship package",
    250: "Comprehensive care for 5 children"
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <div className="space-y-6 py-4">
          {/* Donation Type */}
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={donationType === "single" ? "default" : "outline"}
                onClick={() => setDonationType("single")}
                className="h-auto py-3 flex flex-col items-start"
              >
                <div className="font-medium">One-time</div>
                <div className="text-xs opacity-80">Single donation</div>
              </Button>
              <Button
                variant={donationType === "monthly" ? "default" : "outline"}
                onClick={() => setDonationType("monthly")}
                className="h-auto py-3 flex flex-col items-start"
              >
                <div className="font-medium">Monthly</div>
                <div className="text-xs opacity-80">Recurring gift</div>
              </Button>
            </div>
          </div>

          {/* Amount Selection */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Select Amount (£)</Label>
            <div className="grid grid-cols-3 gap-2">
              {presetAmounts.map((preset) => (
                <Button
                  key={preset}
                  variant={amount === preset && !customAmount ? "default" : "outline"}
                  onClick={() => {
                    setAmount(preset);
                    setCustomAmount("");
                  }}
                  className="h-12"
                >
                  £{preset}
                </Button>
              ))}
            </div>
            {amount && !customAmount && amountDescriptions[amount] && (
              <p className="text-sm text-muted-foreground text-center animate-fade-in">
                {amountDescriptions[amount]}
              </p>
            )}
          </div>

          {/* Custom Amount */}
          <div className="space-y-2">
            <Label htmlFor="custom-amount">Or enter custom amount (£)</Label>
            <Input
              id="custom-amount"
              type="number"
              placeholder="Enter amount"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              min="1"
            />
          </div>

          {/* Summary */}
          <div className="bg-accent/50 rounded-lg p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Donation amount:</span>
              <span className="font-semibold">£{customAmount || amount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Frequency:</span>
              <span className="font-semibold capitalize">{donationType}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddToBasket}
              className="flex-1"
            >
              Add to Basket
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DonationPopup;
