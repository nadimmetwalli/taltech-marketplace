import { Search, Plus, User, Store, LogIn } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Link from "next/link";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import taltechLogo from '@/assets/taltech-logo.png'

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container flex h-16 items-center justify-between gap-7">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 px-10 font-poppins font-bold text-xl">
          <span className="text-cherry">TalTech</span>
          <span className="text-cherry">Marketplace</span>
        </Link>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
            <Input
              placeholder="Search for items..." 
              className="pl-10 h-10 bg-secondary border-0"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link href="/sell">
            <Button variant="cherry" size="sm" className='gap-2'>
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Müü Midagi</span>
            </Button>
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="relative h-9 w-9 rounded-full bg-secondary flex items-center justify-center hover:bg-muted transition-colors">
                <User className="h-4 w-4 text-foreground"/>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem asChild>
                <Link href="/login" className="flex items-center gap-2 cursor-pointer">
                  <LogIn className="h-4 w-4"/>
                  Logi sisse
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/my-store" className="flex items-center gap-2 cursor-pointer">
                  <Store className="h-4 w-4"/>
                  Mu pood
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/account" className="flex items-center gap-2 cursor-pointer">
                  <User className="h-4 w-4" />
                  Mu konto
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}

export default Navbar;
