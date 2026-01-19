import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface FilterSidebarProps {
  filters: {
    categories: string[];
    minPrice: number;
    maxPrice: number;
    sortBy: string;
  };
  onChange: (filters: FilterSidebarProps["filters"]) => void;
}

// Translated categories
// Canonical category labels (match product data and homepage)
const categories = [
  "Tehnika",
  "Riided",
  "Aksessuaarid",
  "Sport & Vaba aeg",
  "Transport",
  "Konspektid",
  "Mööbel",
  "Muu",
];

export function FilterSidebar({ filters, onChange }: FilterSidebarProps) {
  const toggleCategory = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    onChange({ ...filters, categories: newCategories });
  };

  return (
    <div className="bg-card rounded-3xl border border-border p-6 space-y-6 sticky top-24">
      {/* Sort By -> Järjesta */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Järjesta</Label>
        <Select value={filters.sortBy} onValueChange={(value) => onChange({ ...filters, sortBy: value })}>
          <SelectTrigger className="w-full mt-3">
            <SelectValue placeholder="Vali järjestus" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Uuemad eespool</SelectItem>
            <SelectItem value="price-low">Hind: odavamad enne</SelectItem>
            <SelectItem value="price-high">Hind: kallimad enne</SelectItem>
            <SelectItem value="popular">Populaarsemad</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        <Label className="text-sm font-medium">Kategooriad</Label>
        <div className="space-y-2 mt-5">
          {categories.map((category) => (
            <label key={category} className="flex items-center gap-3 cursor-pointer group">
              <Checkbox checked={filters.categories.includes(category)} onCheckedChange={() => toggleCategory(category)} />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{category}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <Label className="text-sm font-medium">Hinnavahemik</Label>
        <Slider
          value={[filters.minPrice, filters.maxPrice]}
          onValueChange={([min, max]) => onChange({ ...filters, minPrice: min, maxPrice: max })}
          max={1000}
          step={10}
          className="mt-5"
        />
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>€{filters.minPrice}</span>
          <span>€{filters.maxPrice}</span>
        </div>
      </div>
    </div>
  );
}