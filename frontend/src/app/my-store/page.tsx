"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/home/Footer";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/contexts/AuthContext";
import { apiService } from "@/lib/api";
import { Product } from "@/types/product";
import { 
  Plus, Edit2, Trash2, Eye, Camera, Shield, Loader2 
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function MyStore() {
  const {toast} = useToast();
  const router = useRouter();
  const {user} = useAuth();

  const [listings, setListings] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  //1) Fetch real listing from the backend
  useEffect(() => {
    const fetchMyListings = async () => {
      if (!user) return;
      try {
        const data = await apiService.getMyProducts(user.id);
        setListings(data);
      } catch (error) {
        console.error("Failed to load store data", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMyListings();
  }, [user]);

  //Auth protection
  if (!user) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 container py-16 text-center">
          <h1 className="font-poppins text-2xl font-bold mb-4">Logi sisse, et oma poodi hallata.</h1>
          <Button variant="cherry" onClick={() => router.push('/login')}>Logi sisse</Button>
        </main>
        <Footer />
      </div>
    );
  }

  const handleDelete = async (id: number) => {
    try {
      await apiService.deleteProduct(id);
      setListings(prev => prev.filter(p => p.id !== id));
      toast({ title: "Kuulutus kustutatud.", description: "Ese on eemaldatud." });
    } catch {
      toast({ title: "Error", description: "Delete failed.", variant: "destructive" });
    }
  };
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 container py-8 max-w-6xl mx-auto px-4">
        <div className="bg-card rounded-3xl border border-border p-8 mb-8 shadow-card">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="relative shrink-0">
              <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center ring-4 ring-background overflow-hidden text-3xl font-bold text-muted-foreground">
                {user.firstName[0]}
              </div>
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-cherry rounded-full flex items-center justify-center border-2 border-background text-white hover:scale-110 transition-transform">
                <Camera className="h-4 w-4"/>
              </button>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="font-poppins text-2xl font-bold text-foreground">
                  {user.firstName} {user.lastName}
                </h1>
                <span className="bg-cherry/10 text-cherry text-[10px] uppercase font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border-0">
                  <Shield className="h-3 w-3"/> Kinnitatud TalTechi tudeng
                </span>
              </div>
              <p className="text-muted-foreground mb-4">
                Ametlik TalTechi Marketplace’i müüja.
              </p>

              <div className="flex items-center gap-6 text-sm text-muted-foreground mb-4">
                <span>⭐ 5.0 rating</span>
                <span>•</span>
                <span>{listings.length} aktiivsed kuulutused</span>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <Edit2 className="h-4 w-4"/> Muuda profiili
              </Button>
            </div>
          </div>
        </div>

        {/*Listings section*/}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-poppins text-xl font-semibold text-foreground">Sinu kuulutused</h2>
          <Button variant="cherry" onClick={() => router.push('/products/create')} className="gap-2">
            <Plus className="h-4 w-4"/> Lisa kuulutus
          </Button>
        </div>

        {/* Grid of listings */}
        {isLoading ? (
          <div className="flex justify-center py-16"><Loader2 className="h-8 w-8 animate-spin text-cherry" /></div>
        ) : listings.length === 0 ? (
          <div className="text-center py-16 bg-card rounded-3xl border border-border border-dashed">
            <p className="text-muted-foreground mb-4">Sinu pood on praegu tühi.</p>
            <Button variant="cherry" onClick={() => router.push('/products/create')}>Loo oma esimene kuulutus</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((item) => (
              <article key={item.id} className="bg-card rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-all">
                <div className="relative aspect-square bg-secondary">
                  {item.imageUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground italic">No Image</div>
                  )}
                  <div className="absolute top-3 left-3 bg-green-500/10 text-green-600 text-[10px] font-bold px-2 py-1 rounded border border-green-500/20">AKTIIVNE</div>
                </div>
                <div className="p-4">
                  <p className="font-poppins text-xl font-bold text-foreground mb-1">€{item.price}</p>
                  <h3 className="text-sm text-muted-foreground line-clamp-1 mb-4">{item.name}</h3>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1 gap-1" onClick={() => router.push(`/products/${item.id}`)}>
                      <Eye className="h-3 w-3"/> Vaata
                    </Button>

                    <Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10" onClick={() => handleDelete(item.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}