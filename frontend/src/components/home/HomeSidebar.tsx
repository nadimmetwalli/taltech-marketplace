"use client";

import Link from 'next/link';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { 
  Home, 
  Search, 
  Heart, 
  MessageCircle, 
  Store, 
  PlusCircle, 
  User,
  BookOpen,
  Laptop,
  Sofa,
  Briefcase,
  Shirt,
  Watch,
  Volleyball,
  Bike,
  MoreHorizontal,
  LogIn
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface Category {
  id: number;
  name: string;
}

const categoryIcons: Record<string, React.ReactNode> = {
  // Matches names from CategoriesSection
  'tehnika': <Laptop className="h-4 w-4" />,
  'riided': <Shirt className="h-4 w-4" />,
  'aksessuaarid': <Watch className="h-4 w-4" />,
  'sport & vaba aeg': <Volleyball className="h-4 w-4" />,
  'transport': <Bike className="h-4 w-4" />,
  'konspektid': <BookOpen className="h-4 w-4" />,
  'mööbel': <Sofa className="h-4 w-4" />,
  'muu': <MoreHorizontal className="h-4 w-4" />,
};

export function HomeSidebar({ className }: { className?: string }) {
  const { user } = useAuth();
  const [categories] = useState<Category[]>([
    { id: 1, name: 'Tehnika' },
    { id: 2, name: 'Riided' },
    { id: 3, name: 'Aksessuaarid' },
    { id: 4, name: 'Sport & Vaba aeg' },
    { id: 5, name: 'Konspektid' },
  ]);

  return (
    <aside className={`w-full shrink-0 ${className}`}>
      <div className="space-y-6">
        {/* User Card */}
        {user ? (
          <div className="bg-card rounded-3xl border border-border p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-cherry/10 flex items-center justify-center text-cherry font-bold">
                {user.firstName?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || 'U'}
              </div>
              <div className="min-w-0">
                <p className="font-medium text-foreground truncate">{user.firstName} {user.lastName}</p>
                <p className="text-xs text-muted-foreground truncate">{user.email}</p>
              </div>
            </div>
            <Link href="/products/create">
              <Button variant="cherry" className="w-full gap-2 rounded-xl">
                <PlusCircle className="h-4 w-4" />
                Müü ese
              </Button>
            </Link>
          </div>
        ) : (
          <div className="bg-card rounded-3xl border border-border p-5 text-center shadow-sm">
            <p className="text-sm text-muted-foreground mb-4">Logi sisse, et müüa esemeid</p>
            <Link href="/login">
              <Button variant="cherry" className="w-full gap-2 rounded-xl">
                <LogIn className="h-4 w-4" />
                Logi sisse
              </Button>
            </Link>
          </div>
        )}

        {/* Quick Links */}
        <div className="bg-card rounded-3xl border border-border p-4 shadow-sm">
          <h3 className="font-poppins font-semibold text-sm text-foreground mb-3 px-2">Kiirlingid</h3>
          <nav className="space-y-1">
            <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-secondary transition-colors">
              <Home className="h-4 w-4 text-muted-foreground" />
              <span>Avaleht</span>
            </Link>
            {user && (
              <>
                <Link href="/my-store" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-secondary transition-colors">
                  <Store className="h-4 w-4 text-muted-foreground" />
                  <span>Minu pood</span>
                </Link>
                <Link href="/orders" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-secondary transition-colors">
                  <MessageCircle className="h-4 w-4 text-muted-foreground" />
                  <span>Tellimused</span>
                </Link>
              </>
            )}
          </nav>
        </div>

        {/* Categories */}
        <div className="bg-card rounded-3xl border border-border p-4 shadow-sm">
          <h3 className="font-poppins font-semibold text-sm text-foreground mb-3 px-2">Kategooriad</h3>
          <nav className="space-y-1">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/?category=${cat.name.toLowerCase()}`}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-secondary transition-colors"
              >
                {categoryIcons[cat.name.toLowerCase()] || <Briefcase className="h-4 w-4 text-muted-foreground" />}
                <span>{cat.name}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
}