"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/Input";

const HeroSectionContent = () => {
  const router = useRouter();
  const params = useSearchParams();
  const [query, setQuery] = useState("");

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cherry-light to-background py-16 md:py-24">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-cherry/5 rounded-full blur-3xl"/>
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-cherry/5 rounded-full blur-3xl" />
      </div>

      <div className="container relative mx-auto z-10">
        <div className="max-w-2xl mx-auto text-center animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-border mb-6">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse-soft"/>
            <span className="text-sm text-muted-foreground">Osta. Müü. Teeni.</span>
          </div>

          {/* Main heading */}
          <h1 className="font-poppins text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
            Tudengilt{" "}
            <span className="text-cherry">Tudengilekfjjfkjf2</span>
          </h1>

          <p className="text-lg text-muted-foreground mb-8 max-w-lg mx-auto">
            Osta ja müü TalTechi peres. Tehnikast ühikatarveteni, sinu soovitud kaup on vaid sõnumi kaugusel.
          </p>

          {/* Search bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const q = query.trim();
              const category = params.get("category");
              const target = q
                ? `/?q=${encodeURIComponent(q)}${category ? `&category=${encodeURIComponent(category)}` : ""}`
                : category
                  ? `/?category=${encodeURIComponent(category)}`
                  : "/";
              router.push(target);
            }}
            className="relative max-w-xl mx-auto"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground"/>
            <Input
              placeholder="Mida sa otsid?"
              className="pl-12 h-14 text-base shadow-card bg-background"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
          {/* Popular searches */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <span className="text-sm text-muted-foreground">Populaarne</span>
            {["Iphone laadija", "Ralph Laureni kampsun", "Iphone 16 pro telefonikate"].map((term) => (
              <button
                key={term}
                className="px-3 py-1.5 text-sm rounded-full bg-background border border-border hover:border-cherry hover:text-cherry transition-colors"
                onClick={() => {
                  const category = params.get("category");
                  const target = `/?q=${encodeURIComponent(term)}${category ? `&category=${encodeURIComponent(category)}` : ""}`;
                  router.push(target);
                }}
                >
                  {term}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const HeroSection = () => {
  return (
    <Suspense fallback={
      <section className="relative overflow-hidden bg-gradient-to-b from-cherry-light to-background py-16 md:py-24">
        <div className="container relative mx-auto z-10">
          <div className="max-w-2xl mx-auto text-center animate-fade-in">
            <div className="text-sm text-muted-foreground">Laadin…</div>
          </div>
        </div>
      </section>
    }>
      <HeroSectionContent />
    </Suspense>
  );
}

export default HeroSection;