"use client";

import { Search, Plus, User, Store, LogIn, Heart, MessageCircle, LogOut } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const NavbarContent = () => {
  const {user, logout} = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const [search, setSearch] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = search.trim();
    const category = params.get("category");
    const target = q
      ? `/?q=${encodeURIComponent(q)}${category ? `&category=${encodeURIComponent(category)}` : ""}`
      : category
        ? `/?category=${encodeURIComponent(category)}`
        : "/";
    router.push(target);
  };

  const handleSellClick = (e: React.MouseEvent) => {
    if (!user) {
      e.preventDefault();
      router.push("/login"); //Redirect to login if not authenticated
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container flex h-16 items-center justify-between gap-7">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 px-10 font-poppins font-bold text-xl">
          <span className="text-cherry">TalTech</span>
          <span className="text-cherry">Marketplace</span>
        </Link>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
            <Input
              placeholder="Search for items..." 
              className="pl-10 h-10 bg-secondary border-0"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </form>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {user && (
            <>
              {/*This only appears if logged in*/}
              <Link href="/wishlist" className="hidden sm:flex">
                <Button variant="ghost" size="icon" className="relative">
                  <Heart className="h-5 w-5"/>
                </Button>
              </Link>

              <Link href="/messages" className="hidden sm:flex">
                <Button variant="ghost" size="icon">
                  <MessageCircle className="h-5 w-5" />
                </Button>
              </Link>    
            </>
          )}

          <Link href="/products/create" onClick={handleSellClick}>
            <Button variant="cherry" size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Müü Midagi</span>
            </Button>
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="relative h-9 w-9 rounded-full bg-secondary flex items-center justify-center hover:bg-muted transition-colors overflow-hidden">
                {/* Logic to show user icon or avatar if you add profiles later */}
                <User className="h-4 w-4 text-foreground"/>
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-48">
              {user ? (
                <>
                  <div className="px-2 py-1.5 text-sm text-muted-foreground">
                    {user.email}
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/my-store" className="flex items-center gap-2 cursor-pointer">
                      <Store className="h-4 w-4"/>
                      Minu Pood
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuItem asChild>
                    <Link href="/account" className="flex items-center gap-2 cursor-pointer">
                      <User className="h-4 w-4"/>
                      Konto
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="cursor-pointer text-destructive">
                    <LogOut className="h-4 w-4 mr-2"/>
                    Logi välja
                  </DropdownMenuItem>
                </>
              ) : (
                <>
                  <DropdownMenuItem asChild>
                    <Link href="/login" className="flex items-center gap-2 cursor-pointer">
                      <LogIn className="h-4 w-4"/>
                      Logi sisse
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuItem asChild>
                    <Link href="/register" className="flex items-center gap-2 cursor-pointer">
                      <User className="h-4 w-4"/>
                      Loo kontot
                    </Link>
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

const Navbar = () => {
  return (
    <Suspense fallback={
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="container flex h-16 items-center justify-between gap-7">
          <Link href="/" className="flex items-center gap-2 px-10 font-poppins font-bold text-xl">
            <span className="text-cherry">TalTech</span>
            <span className="text-cherry">Marketplace</span>
          </Link>
        </div>
      </header>
    }>
      <NavbarContent />
    </Suspense>
  );
}

export default Navbar;
