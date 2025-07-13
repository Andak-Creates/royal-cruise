import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Upload, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BookingDialogProps {
  isOpen: boolean;
  onClose: () => void;
  cruiseTitle: string;
  cruisePrice: string;
}

const BookingDialog = ({ isOpen, onClose, cruiseTitle, cruisePrice }: BookingDialogProps) => {
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [paymentProof, setPaymentProof] = useState("");
  const { toast } = useToast();
  
  const usdtWalletAddress = "TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(usdtWalletAddress);
    toast({
      title: "Copied!",
      description: "USDT wallet address copied to clipboard",
    });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setProofFile(file);
    }
  };

  const handleSubmit = () => {
    if (!paymentProof && !proofFile) {
      toast({
        title: "Payment Proof Required",
        description: "Please provide proof of payment before confirming",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Booking Submitted!",
      description: "Your booking has been submitted for verification. We'll contact you within 24 hours.",
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold text-primary">
            Book Your Cruise
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Cruise Details */}
          <div className="bg-primary/5 p-4 rounded-lg">
            <h3 className="font-semibold text-primary mb-2">{cruiseTitle}</h3>
            <p className="text-2xl font-bold text-primary">{cruisePrice}</p>
          </div>

          {/* USDT Payment Section */}
          <div className="space-y-4">
            <h4 className="font-semibold text-primary">Payment Method: USDT (Tether)</h4>
            
            <div className="bg-background border-2 border-primary/20 rounded-lg p-4">
              <Label className="text-sm font-medium text-muted-foreground">
                Send USDT to this wallet address:
              </Label>
              <div className="flex items-center space-x-2 mt-2">
                <Input 
                  value={usdtWalletAddress}
                  readOnly
                  className="font-mono text-sm"
                />
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={copyToClipboard}
                  className="shrink-0"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="bg-accent/10 p-3 rounded-lg">
              <p className="text-sm text-muted-foreground">
                ⚠️ Please send the exact amount of {cruisePrice} in USDT to the wallet address above.
              </p>
            </div>
          </div>

          {/* Proof of Payment Section */}
          <div className="space-y-4">
            <h4 className="font-semibold text-primary">Proof of Payment</h4>
            
            <div className="space-y-3">
              <div>
                <Label htmlFor="payment-proof">Transaction ID or Screenshot</Label>
                <Textarea
                  id="payment-proof"
                  placeholder="Enter transaction ID or describe your payment proof..."
                  value={paymentProof}
                  onChange={(e) => setPaymentProof(e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="file-upload">Upload Payment Screenshot</Label>
                <div className="mt-1">
                  <Input
                    id="file-upload"
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileUpload}
                    className="cursor-pointer"
                  />
                  {proofFile && (
                    <div className="flex items-center mt-2 text-sm text-primary">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      {proofFile.name}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <Button 
            onClick={handleSubmit}
            className="w-full ocean-button"
            size="lg"
          >
            <Upload className="w-4 h-4 mr-2" />
            Submit Booking
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Your booking will be verified within 24 hours after payment confirmation.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BookingDialog;