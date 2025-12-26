"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/home/Footer";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/label";
import  Textarea  from "@/components/ui/Textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { title } from "process";

const conditions = [
    {value: "new", label: "Uus"},
    {value: "like_new", label: "Peaaegu uus"},
    {value: "good", label: "Hea"},
    {value: "normal", label: "Normal"},
    {value: "poor", label: "Väga kasutatud"},
];

const handoverOptions = [
  { value: "library", label: "Raamatukogu" },
  { value: "mainBuilding", label: "Peamaja fuajees" },
  { value: "studentHouse", label: "Tudengimaja" },
  { value: "shipping", label: "Kohaletoimetamine" },
];

const SellItem = () => {
    const router = useRouter();
    const {toast} = useToast();
    const {user} = useAuth();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [step, setStep] = useState(1);
    const [isUploading, setIsUploading] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        images: [] as string[], //stores local preview URLs
        title: "",
        category: "",
        condition: "",
        description: "",
        price: "",
        handover: "",
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    if (!user) {
        return (
            <div className="min-h-screen flex flex-col bg-background">
                <Navbar />
                <main className="flex-1 container flex flex-col items-center justify-center text-center">
                    <h1 className="font-poppins text-2xl font-bold mb-4">Müümiseks logi sisse.</h1>
                    <p className="text-muted-foreground mb-6">Loo konto, et alustada müümist teistele tudengitele.</p>
                    <Button variant="cherry" onClick={() => router.push('/login')}>
                        Logi sisse
                    </Button>
                </main>
                <Footer />
            </div>
        );
    }

    //Image handling logic
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    // Simulate upload by creating local preview URLs
    const newImageUrls = Array.from(files).map(file => URL.createObjectURL(file));

    setFormData(prev => ({
      ...prev,
      // Add new images and limit to 5
      images: [...prev.images, ...newImageUrls].slice(0, 5),
    }));
    
    setIsUploading(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = ''; // Reset file input
    }

    // Clear image error if one exists
    if (errors.images) {
        setErrors(prev => ({ ...prev, images: undefined }));
    }
  };

    const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  //Validate logic
  const validateStep = (currentStep: number) => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (formData.images.length === 0) {
        newErrors.images = "Please add at least one image";
      }
    }

    if (currentStep === 2) {
      if (!formData.title.trim()) newErrors.title = "Title is required";
      // Note: Category and Condition are required in UI but not sent to backend yet
      if (!formData.category) newErrors.category = "Category is required";
      if (!formData.condition) newErrors.condition = "Condition is required";
    }

    if (currentStep === 3) {
      if (!formData.price || parseFloat(formData.price) <= 0) {
        newErrors.price = "Please enter a valid price";
      }
      if (!formData.handover) newErrors.handover = "Please select a handover option";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

    const nextStep = () => {
    if (validateStep(step)) {
      setStep(prev => Math.min(prev + 1, 3));
    }
  };

  const prevStep = () => {
    setStep(prev => Math.max(prev - 1, 1));
  };

    const handleSubmit = async () => {
    if (!validateStep(3)) return;
    setIsLoading(true);

    try {
      // Sending only supported fields to your Spring Boot backend
      await apiService.createProduct({
        name: formData.title,
        description: formData.description,
        price: parseFloat(formData.price),
        imageUrl: formData.images.length > 0 ? formData.images[0] : undefined
      });

      toast({
        title: "Kuulutus on loodud!",
        description: "Your item and its image link are now saved in the database.",
      });
      router.push("/products");
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to create listing. Please check connection.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
   <div className="min-h-screen flex flex-col bg-background">
    <Navbar />
    <main className="flex-1 container py-8 max-w-2xl mx-auto">
        <h1 className="font-poppins text-3xl font-bold text-foreground mb-2">Pane ese müüki</h1>
        <p className="text-muted-foreground mb-8">Pane oma ese müüki 3 lihtsa sammuga.</p>

        <div className="flex items-center gap-2 mb-8">
          {[1,2,3].map((num) => (
            <div key={num} className="flex items-center gap-2 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors{
                  step >= num ? 'bg-cherry text-white' : 'bg-secondary text-muted-foreground'}`}>
                    {step > num ? <Check className="h-4 w-4" /> : num}
              </div>
              {num < 3 && <div className={`flex-1 h-1 rounded-full ${step > num ? 'bg-cherry' : 'bg-secondary'}`} />}
            </div>
          ))}
        </div>
        {/*Form Card*/}
        <div className="bg-card rounded-3xl border border-border p-8 shadow-card">
          {/*Images*/}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-poppins text-xl font-semibold mb-2">Lisa Pildid</h2>
                <p className="text-sm text-muted-foreground">
                  Head fotod aitavad sinu esemel kiiremini müüa. Lisa kuni 5 pilti.
                </p>
              </div>

              <input 
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="hidden"
              />

              {/*Image grid*/}
              <div className="grid grid-cols-3 gap-4">
                {formData.images.map((image, index) => (
                  <div key={index} className="relative aspect-square rounded-2xl overflow-hidden bg-secondary">
                    <img src={image} alt="" className="w-full h-full object-cover"/>
                    <button
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-background/90 flex items-center justify-center hover:bg-background"
                      type="button"
                    >
                      <X className="h-3 w-3"/>
                    </button>
                  </div>
                ))}

                {/*Add photo button*/}
                {formData.images.length < 5 && (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    className="aspect-square rounded-2xl border-2 border-dashed border-border hover:border-cherry/50 flex flex-col items-center justify-center gap-2 transition-colors disabled:opacity-50"
                    type="button"
                  >
                    {isUploading ? (
                      <Loader2 className="h-8 w-8 text-muted-foreground animate-spin"/>
                    ) : (
                      <>
                        <ImagePlus className="h-8 w-8 text-muted-foreground"/>
                        <span className="text-xs text-muted-foreground">Lisa Pildi</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {errors.images && (
                <p className="text-sm text-destructive">{errors.images}</p>
              )}
            </div>
          )}

          {/*Step 2: Details*/}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-poppins text-xl font-semibold mb-2">Toote üksikasjad</h2>
                <p className="text-sm text-muted-foreground">Kirjelda, mida müüd.</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input 
                    id="title"
                    placeholder="nt., MacBook Pro 2021 M1"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  />
                  {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Category *</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        {/* Hardcoded categories for UI match, replace with fetch later */}
                        <SelectItem value="electronics">Electronics</SelectItem>
                        <SelectItem value="books">Books</SelectItem>
                        <SelectItem value="clothing">Clothing</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.category && <p className="text-sm text-destructive">{errors.category}</p>}
                  </div>

                  <div className="space-y-2">
                      <Label>Condition *</Label>
                      <Select
                        value={formData.condition}
                        onValueChange={(value) => setFormData(prev => ({ ...prev, condition: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select"/>
                        </SelectTrigger>
                        <SelectContent>
                          {conditions.map((cond) => (
                            <SelectItem key={cond.value} value={cond.value}>{cond.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.condition && <p className="text-sm text-destructive">{errors.condition}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Kirjeldus</Label>
                  <Textarea
                    id="description"
                    placeholder="Kirjelda oma eset, selle seisukorda ja miks sa selle müüd..."
                    rows={5}
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  />
                </div>
              </div>
            </div>
          )}

          {/*Step 3, Pricing*/}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-poppins text-xl font-semibold mb-2">Set Your Price</h2>
                <p className="text-sm text-muted-foreground">Vali hind ja üleandmise viis.</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Hind (€)</Label>
                  <Input 
                    id="price"
                    type="number"
                    placeholder=""
                    min="0"
                    value={formData.price}
                    onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                    className="text-2xl font-bold h-14"
                  />
                  {errors.price && <p className="text-sm text-destructive">{errors.price}</p>}
                </div>

                <div className="space-y-2">
                  <Label>Handover Option *</Label>
                  <Select
                    value={formData.handover}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, handover: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Vali kohtumispaik"/>
                    </SelectTrigger>
                    <SelectContent>
                      {handoverOptions.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.handover && <p className="text-sm text-destructive">{errors.handover}</p>}
                </div>
              </div>
            </div>
          )}

          {/*Navigation*/}
          <div className="flex justify-between mt-8 pt-6 border-t border-border">
            {step > 1 ? (
              <Button variant="ghost" onClick={prevStep} className="gap-2">
                <ArrowLeft className="h-4 w-4" /> Tagasi
              </Button>
            ) : null}

            {step < 3 ? (
              <Button variant="cherry" onClick={nextStep} className="gap-2">
                Järgimine <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button variant="cherry" onClick={handleSubmit} disabled={isLoading} className="gap-2">
                {isLoading ? "Publishing..." : "Publish Listing"}
                <Check className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
    </main>
    <Footer />
   </div>
  );
};

export default SellItem;