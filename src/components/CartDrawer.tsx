import { ShoppingCart, X, Trash2, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCart } from "@/contexts/CartContext";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface CartDrawerProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const CartDrawer = ({ isOpen, onOpenChange }: CartDrawerProps) => {
  const { items, addItem, removeItem, updateQuantity, clearCart, totalAmount, itemCount } = useCart();
  const [coverProcessingFee, setCoverProcessingFee] = useState(false);
  const navigate = useNavigate();

  // Open cart when new item is added
  useEffect(() => {
    if (itemCount > 0) {
      onOpenChange(true);
    }
  }, [itemCount, onOpenChange]);

  const processingFee = totalAmount * 0.03;
  const finalTotal = coverProcessingFee ? totalAmount + processingFee : totalAmount;

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col h-full">
        <SheetHeader className="flex-shrink-0">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Donation Cart ({itemCount})
          </SheetTitle>
          <SheetDescription>
            Review your donations before checkout
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 flex flex-col overflow-hidden mt-6 min-h-0">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground">Your cart is empty</p>
              <p className="text-sm text-muted-foreground mt-1">
                Add donations to get started
              </p>
            </div>
          ) : (
            <div className="flex-1 flex flex-col min-h-0 gap-4">
              {/* Cart Items - Scrollable area with clear boundary */}
              <div className="flex-1 overflow-y-auto space-y-3 min-h-0 pb-2">
                <h4 className="text-sm font-semibold text-muted-foreground mb-2 sticky top-0 bg-background py-1">
                  Your Donations ({itemCount})
                </h4>
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col p-3 bg-card border rounded-lg shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm">{item.fundLabel}</h4>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {item.type === "monthly" ? "Monthly" : "One-time"} donation
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeItem(item.id)}
                        className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10 flex-shrink-0"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-base font-bold text-primary">
                        ₹{item.amount.toLocaleString()}
                      </p>
                      <div className="flex items-center gap-1 bg-muted rounded-md p-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 hover:bg-background"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="text-sm font-medium min-w-[24px] text-center">
                          {item.quantity}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 hover:bg-background"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              {/* Upsell Items (inside scroll) */}
              {items.length > 0 && (
                <div className="border-t pt-3">
                  <h4 className="text-sm font-semibold mb-2">Consider Adding</h4>
                  <div className="space-y-2">
                    {[
                      { fund: "emergency", label: "Emergency Relief", amount: 500 },
                      { fund: "education", label: "Education Support", amount: 1000 },
                    ].map((upsell) => (
                      <button
                        key={upsell.fund}
                        onClick={() => addItem({
                          amount: upsell.amount,
                          fund: upsell.fund,
                          fundLabel: upsell.label,
                          type: "single"
                        })}
                        className="w-full flex items-center justify-between p-2.5 bg-accent/10 hover:bg-accent/20 rounded-md transition-colors text-left"
                      >
                        <div>
                          <p className="font-medium text-xs">{upsell.label}</p>
                          <p className="text-[10px] text-muted-foreground">Quick add</p>
                        </div>
                        <span className="text-xs font-semibold text-accent">
                          +₹{upsell.amount}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              </div>

              {/* Total and Actions - Fixed at bottom */}
              <div className="flex-shrink-0 border-t pt-3 space-y-3 bg-background">
                {/* Processing Fee Option */}
                <div className="flex items-start space-x-2 p-2.5 bg-muted/30 rounded-lg">
                  <Checkbox
                    id="processing-fee"
                    checked={coverProcessingFee}
                    onCheckedChange={(checked) => setCoverProcessingFee(checked as boolean)}
                    className="mt-0.5"
                  />
                  <div className="flex-1">
                    <Label
                      htmlFor="processing-fee"
                      className="text-xs font-medium cursor-pointer leading-tight"
                    >
                      Cover 3% processing fee (₹{processingFee.toFixed(2)})
                    </Label>
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      Help maximize your impact
                    </p>
                  </div>
                </div>

                {/* Total Breakdown */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Donation:</span>
                    <span className="font-semibold">₹{totalAmount.toLocaleString()}</span>
                  </div>
                  {coverProcessingFee && (
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Processing Fee:</span>
                      <span>₹{processingFee.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-base font-bold border-t pt-1.5">
                    <span>Total:</span>
                    <span className="text-primary">₹{finalTotal.toLocaleString()}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <Button 
                    variant="hero" 
                    size="lg" 
                    className="w-full h-11"
                    onClick={() => {
                      onOpenChange(false);
                      navigate("/checkout");
                    }}
                  >
                    Proceed to Checkout
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full h-10"
                    onClick={() => onOpenChange(false)}
                  >
                    Continue Donation
                  </Button>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="flex-shrink-0 pt-2 border-t">
                <p className="text-[10px] text-muted-foreground text-center">
                  🔒 Secure Payment • 100% Tax Deductible
                </p>
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;
