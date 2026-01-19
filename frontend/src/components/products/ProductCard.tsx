"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Clock, Heart } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Product } from "@/types/product";
import { apiService } from "@/lib/api";

const conditionLabels: Record<string, string> = {
  new: "Uus",
  like_new: "Peaaegu uus",
  good: "Heas korras",
  normal: "Kasutatud",
  poor: "Väga kasutatud",
};

export default function ProductCard({ product }: { product: Product }) {
  const [isLiked, setIsLiked] = useState(false);
  const [isLiking, setIsLiking] = useState(false);
  const [likedOrderId, setLikedOrderId] = useState<number | null>(null);

  // Check if this product is already liked
  useEffect(() => {
    const checkIfLiked = async () => {
      try {
        const orders = await apiService.getOrders();
        const likedOrder = orders.find((order: { productId: number; id: number }) => order.productId === product.id);
        if (likedOrder) {
          setIsLiked(true);
          setLikedOrderId(likedOrder.id);
        }
      } catch {
        // If not logged in or error, just ignore
      }
    };
    checkIfLiked();
  }, [product.id]);

  const handleLike = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation to product page
    e.stopPropagation();
    if (isLiking) return;
    
    setIsLiking(true);
    try {
      if (isLiked && likedOrderId) {
        // Unlike - delete the order
        await apiService.deleteOrder(likedOrderId);
        setIsLiked(false);
        setLikedOrderId(null);
      } else {
        // Like - create order
        const order = await apiService.createQuickOrder(product.id);
        setIsLiked(true);
        setLikedOrderId(order.id);
      }
    } catch (error) {
      console.error("Failed to toggle like", error);
    } finally {
      setIsLiking(false);
    }
  };

  return (
    <Link href={`/products/${product.id}`} className="group">
      <div className="bg-card rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col">
        {/* Product Image */}
        <div className="relative aspect-square bg-secondary overflow-hidden">
          {product.imageUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground italic">Pilt puudub</div>
          )}
          
          {/* Top Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            <span className="bg-background/90 backdrop-blur-sm text-foreground text-[10px] uppercase font-bold px-2 py-1 rounded-md shadow-sm border border-border">
              {product.condition ? conditionLabels[product.condition] : "Kasutatud"}
            </span>
          </div>

          {/* Heart/Like Button */}
          <button
            onClick={handleLike}
            className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer ${
              isLiked 
                ? 'bg-cherry text-white' 
                : 'bg-background/90 backdrop-blur-sm text-muted-foreground hover:text-cherry hover:bg-background border border-border'
            }`}
          >
            <Heart className={`h-4 w-4 ${isLiked ? 'fill-white' : ''}`} />
          </button>
        </div>

        {/* Product Info */}
        <div className="p-4 flex flex-col flex-1">
          <div className="flex justify-between items-start mb-1">
            <p className="font-poppins text-xl font-bold text-foreground">€{product.price}</p>
          </div>
          
          <h3 className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
            {product.name}
          </h3>

          {/* Seller & Time Info */}
          <div className="pt-3 border-t border-border flex items-center justify-between mt-auto">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-cherry/10 flex items-center justify-center text-[10px] font-bold text-cherry border border-cherry/20">
                {product.user?.firstName?.[0] || "S"}
              </div>
              <span className="text-[11px] font-medium text-foreground truncate max-w-[80px]">
                {product.user?.firstName || "Müüja"}
              </span>
            </div>
            
            <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <Clock className="h-3 w-3" />
              {product.createdAt ? formatDistanceToNow(new Date(product.createdAt), { addSuffix: true }) : "Hiljuti"}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
