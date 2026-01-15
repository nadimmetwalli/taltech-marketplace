"use client";

import { useParams } from "next/navigation";
import ProductDetailsPage from "@/components/products/ProductDetailsPage";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/home/Footer";

export default function Page() {
  const params = useParams();
  const productId = params.productId as string;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1">
        <ProductDetailsPage productId={productId} />
      </main>
      <Footer />
    </div> 
  );
}