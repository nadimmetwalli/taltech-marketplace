"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/label";
import Textarea from "@/components/ui/Textarea";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { apiService } from "@/lib/api";
import { 
  ImagePlus, 
  ArrowRight, 
  ArrowLeft, 
  Check,
  X,
  Loader2
} from "lucide-react";

// Design constants from prototype
const conditions = [
  { value: "new", label: "New" },
  { value: "like_new", label: "Like New" },
  { value: "good", label: "Good" },
  { value: "fair", label: "Fair" },
  { value: "poor", label: "Poor" },
];

const handoverOptions = [
  { value: "library", label: "Library Meetup" },
  { value: "campus", label: "On Campus" },
  { value: "dorm", label: "Dorm Pickup" },
  { value: "shipping", label: "Shipping Available" },
];

export default function CreateProductForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { user } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    images: [] as string[],
    name: "", // Maps to your backend 'name'
    category: "",
    condition: "",
    description: "",
    price: "",
    handover: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // 1. Auth Protection Logic
  if (!user) {
    return (
      <div className="text-center py-16">
        <h1 className="font-poppins text-2xl font-bold mb-4">Sign in to sell items</h1>
        <p className="text-muted-foreground mb-6">Create an account to start selling to other students</p>
        <Button variant="cherry" onClick={() => router.push('/login')}>
          Sign In
        </Button>
      </div>
    );
  }

  // 2. Wizard Navigation Logic
  const validateStep = (currentStep: number) => {
    const newErrors: Record<string, string> = {};
    if (currentStep === 2 && !formData.name.trim()) newErrors.name = "Title is required";
    if (currentStep === 3 && (!formData.price || parseFloat(formData.price) <= 0)) {
      newErrors.price = "Please enter a valid price";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => validateStep(step) && setStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  // 3. Final Submit to Spring Boot
  const handleSubmit = async () => {
    if (!validateStep(3)) return;
    setIsLoading(true);

    try {
      // Connects to your backend ProductCreationRequest
      await apiService.createProduct({
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price)
      });

      toast({
        title: "Listing created! 🎉",
        description: "Your item is now visible to other students.",
      });
      router.push("/products");
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to create listing. Please check your connection.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto py-8">
      <h1 className="font-poppins text-3xl font-bold text-foreground mb-2">Sell an Item</h1>
      <p className="text-muted-foreground mb-8">List your item in 3 easy steps</p>

      {/* Progress Steps UI */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].map((num) => (
          <div key={num} className="flex items-center gap-2 flex-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
              step >= num ? 'bg-cherry text-white' : 'bg-secondary text-muted-foreground'
            }`}>
              {step > num ? <Check className="h-4 w-4" /> : num}
            </div>
            {num < 3 && <div className={`flex-1 h-1 rounded-full ${step > num ? 'bg-cherry' : 'bg-secondary'}`} />}
          </div>
        ))}
      </div>

      <div className="bg-card rounded-3xl border border-border p-8 shadow-card">
        {/* Step 1: Images (Placeholder for now) */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="font-poppins text-xl font-semibold mb-2">Add Photos</h2>
            <div className="aspect-video rounded-2xl border-2 border-dashed border-border flex flex-col items-center justify-center gap-2">
              <ImagePlus className="h-10 w-10 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Photos will be saved to your profile soon!</p>
            </div>
          </div>
        )}

        {/* Step 2: Details */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="font-poppins text-xl font-semibold">Item Details</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Title *</Label>
                <Input
                  id="name"
                  placeholder="e.g., MacBook Pro 2021 M1"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                />
                {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your item..."
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={4}
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Pricing */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="font-poppins text-xl font-semibold">Set Your Price</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="price">Price (€) *</Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="0.00"
                  value={formData.price}
                  onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                  className="text-2xl font-bold h-14"
                />
                {errors.price && <p className="text-sm text-destructive">{errors.price}</p>}
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t">
          {step > 1 ? (
            <Button variant="ghost" onClick={prevStep} className="gap-2">
              <ArrowLeft className="h-4 w-4" /> Back
            </Button>
          ) : <div />}

          {step < 3 ? (
            <Button variant="cherry" onClick={nextStep} className="gap-2">
              Next <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button variant="cherry" onClick={handleSubmit} disabled={isLoading} className="gap-2">
              {isLoading ? <Loader2 className="animate-spin h-4 w-4" /> : "Publish Listing"}
              <Check className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}