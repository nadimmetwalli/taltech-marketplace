"use client";

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { apiService } from '@/lib/api'
import { Product } from '@/types/product'
import { Button } from '@/components/ui/Button'
import { 
  Heart, MessageCircle, Share2, MapPin, Clock, Shield, 
  ChevronLeft, Loader2, ShoppingCart 
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Props {
  productId: string;
}

export default function ProductDetailsPage({productId}: Props) {
  const router = useRouter();
  const {toast} = useToast();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLiking, setIsLiking] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  //Fetch data from the backend
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await apiService.getProductById(Number(productId));

        //We cast the response to the Product type
        setProduct(data as unknown as Product);
      } catch (error) {
        console.error("Product not found", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  // Check if product is already liked and get orderId
  const [likedOrderId, setLikedOrderId] = useState<number | null>(null);
  
  useEffect(() => {
    const checkIfLiked = async () => {
      try {
        const orders = await apiService.getOrders();
        const likedOrder = orders.find((order: { productId: number; id: number }) => order.productId === Number(productId));
        if (likedOrder) {
          setIsLiked(true);
          setLikedOrderId(likedOrder.id);
        } else {
          setIsLiked(false);
          setLikedOrderId(null);
        }
      } catch {
        // If not logged in or error, just ignore
      }
    };
    checkIfLiked();
  }, [productId]);

  const handleLike = async () => {
    if (isLiking) return;
    setIsLiking(true);
    try {
      if (isLiked && likedOrderId) {
        // Unlike - delete the order
        await apiService.deleteOrder(likedOrderId);
        setIsLiked(false);
        setLikedOrderId(null);
        toast({
          title: "Eemaldatud meeldivatest",
          description: "Toode on meeldivatest eemaldatud"
        });
      } else {
        // Like - create order
        const order = await apiService.createQuickOrder(Number(productId));
        setIsLiked(true);
        setLikedOrderId(order.id);
        toast({
          title: "Lisatud meeldivate hulka! ❤️",
          description: "Leiad toote menüüst 'Meeldivad tooted'"
        });
      }
    } catch (error) {
      console.error("Failed to toggle like", error);
      toast({
        title: "Viga",
        description: "Tegevus ebaõnnestus",
        variant: "destructive"
      });
    } finally {
      setIsLiking(false);
    }
  };

  const handleShare = async () => {
    await navigator.clipboard.writeText(window.location.href);
    toast({title: "Link kopeeritud", description: "Toote link on lõikelaual"})
  };

  const conditionLabels: Record<string, string> = {
    new: "Uus",
    like_new: "Peaaegu uus",
    good: "Heas korras",
    normal: "Kasutatud",
    poor: "Väga kasutatud",   
  };

  const handoverLabels: Record<string, string> = {
    library: "Raamatukogu",
    mainBuilding: "Peamaja fuajee",
    studentHouse: "Tudengimaja",
    shipping: "Pakiautomaat",
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-cherry" />
      </div>
    );
  }

  if (!product) {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-4">Toodet ei leitud</h1>
        <Button variant="cherry" onClick={() => router.push("/")}>Tagasi pealehele</Button>
      </div>
    );
  }

  return (
    <div className="container py-8 max-w-6xl mx-auto px-4">
      <nav className="mb-6">
        <button onClick={() => router.back()} className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors">
          <ChevronLeft className="h-4 w-4" /> Tagasi Sirvima
        </button>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        {/*Left side*/}
        <div className="space-y-4">
          <div className="relative aspect-[4/3] bg-secondary rounded-3xl overflow-hidden shadow-sm">
            {product.imageUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground italic bg-muted">Pilt puudub</div>
            )}
          </div>
        </div>

        {/*Right side*/}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-secondary text-secondary-foreground text-[10px] uppercase font-bold px-2 py-0.5 rounded-full">
                {product.handoverOption ? handoverLabels[product.handoverOption] : "Taltech Kampus"}
              </span>

              {/*Dynamic condition badge*/}
              <span className="border border-border text-muted-foreground text-[10px] uppercase font-bold px-2 py-0.5 rounded-full">
                {product.condition ? conditionLabels[product.condition] : "Heas korras"}
              </span>
            </div>
            <h1 className="font-poppins text-3xl md:text-4xl font-bold text-foreground leading-tight">
              {product.name}
            </h1>
          </div>

          <p className="text-4xl font-bold font-poppins text-cherry">
            €{product.price}
          </p>

          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Kirjeldus</h3>
            <p className="text-muted-foreground leading-relaxed">
              {product.description || "Selle toote kohta puudub kirjeldus."}
            </p>
          </div>

          <div className="flex items-center gap-6 text-sm text-muted-foreground pt-2 border-t border-border">
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-cherry" /> {product.handoverOption ? handoverLabels[product.handoverOption] : "TalTech"}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4" /> 
              Lisatud: {product.createdAt ? new Date(product.createdAt).toLocaleDateString('et-EE') : "Hiljuti"}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button 
              variant="cherry" 
              size="lg" 
              className="flex-1 gap-2 h-14 text-lg cursor-pointer hover:bg-cherry/90"
              onClick={() => router.push(`/orders/confirm?productId=${product.id}&quantity=1`)}
            >
              <ShoppingCart className="h-5 w-5" /> Osta kohe
            </Button>
            <Button variant="outline" size="lg" className="flex-1 gap-2 h-14 text-lg hover:bg-cherry/5">
              <MessageCircle className="h-5 w-5" /> Sõnum müüjale
            </Button>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={handleLike}
              disabled={isLiking}
              className={`flex items-center gap-2 text-sm transition-colors ${
                isLiked 
                  ? 'text-cherry hover:text-cherry/70 cursor-pointer' 
                  : 'text-muted-foreground hover:text-cherry cursor-pointer'
              }`}
            >
              <Heart className={`h-4 w-4 ${isLiked ? 'fill-cherry' : ''}`} />
              {isLiking ? (isLiked ? 'Eemaldamine...' : 'Lisamine...') : isLiked ? 'Meeldib!' : 'Salvesta sooviloendisse'}
            </button>
            <button onClick={handleShare} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-cherry transition-colors">
              <Share2 className="h-4 w-4" /> Jaga kuulutust
            </button>
          </div>

          <div className="bg-card rounded-3xl border border-border p-6 mt-8 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center text-xl font-bold text-muted-foreground ring-2 ring-background">
                   {product.user?.firstName?.[0] || "S"}
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-cherry rounded-full border-2 border-background flex items-center justify-center">
                  <Shield className="h-3 w-3 text-white" />
                </div>
              </div>
              
              <div className="flex-1">
                <h3 className="font-bold text-foreground">
                  {product.user?.storeName || `${product.user?.firstName || 'TalTech'} Müüja`}
                </h3>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                  <span>⭐ 5.0 reiting</span>
                  <span>•</span>
                  <span className="text-cherry font-medium italic">Kontrollitud tudeng</span>
                </div>
              </div>

              <Button variant="outline" size="sm" onClick={() => router.push(`/seller/${product.user?.id}`)}>
                Vaata poodi
              </Button>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
