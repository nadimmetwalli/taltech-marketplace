"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button"; 
import { Input } from "@/components/ui/Input";   
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiService } from "@/lib/api";
import { Mail, Lock, ArrowRight, CheckCircle } from "lucide-react";
import type { UserRegistrationRequest } from "@/types/auth";

export default function RegistrationForm() {
    const router = useRouter();
    const {toast} = useToast();

    const [formData, setFormData] = useState<UserRegistrationRequest>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    });

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const validateEmail = (email: string) => {
        return email.toLowerCase().endsWith("@taltech.ee");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (formData.password !== formData.confirmPassword) {
            setError("Paroolid ei ühti");
            return;
        }

        //Validation logic
        if (!formData.firstName.trim() || !formData.lastName.trim()) {
            setError("Palun sisesta oma täisnimi");
            return;
        }

        if (!validateEmail(formData.email)) {
            setError("Lubatud on ainult @taltech.ee e-posti aadressid");
            return;
        }

        setIsLoading(true);

        try {
            //Calling my backend service
            await apiService.registerUser({
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                password: formData.password,
            });


            setSuccess(true);
            toast({
                title: "Konto loomine õnnestus!",
                description: "Tere tulemast TalTechi MarketPlace’i."
            });
        } catch {
            setError("Registreerimine ebaõnnestus. E-post võib olla juba kasutusel");
        } finally {
            setIsLoading(false);
        }
    };

    //this handles typing in any box
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        setFormData(prev => ({...prev, [name]: value}));
    }

    if (success) {
        return (
            <div className="w-full max-w-md text-center animate-in fade-in zoom-in duration-300">
                <div className="bg-card rounded-3xl border border-border p-8 shadow-card">
                    <div className="w-17 h-16 bg-cherry/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="h-8 w-8 text-cherry" />
                    </div>
                    <h1 className="font-poppins text-2xl font-bold text-foreground mb-2">
                        Tere Tulemast!
                    </h1>
                    <p className="text-muted-foreground mt-4">
                        Sinu konto on loodud. Vaata, mida teised tudengid müüvad, või loo oma pood ja hakka raha teenima.
                    </p>
                    <Button variant="cherry" className="w-full mt-4" size="lg" onClick={() => router.push("/login")}>
                        Logi sisse, et alustada
                        <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                </div>
            </div>
        );
    }

    return (
    <div className="w-full max-w-md">
        {/* Logo ja Pealkiri */}
        <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 font-poppins font-bold text-2xl">
                <span className="text-cherry">TalTech</span>
                <span className="text-foreground">Marketplace</span>
            </Link>
            <p className="text-muted-foreground mt-2">Liitu TalTechi Marketplace’iga</p>
        </div>

        {/* Valge Kaart */}
        <div className="bg-card rounded-3xl border border-border p-8 shadow-card">
            <form onSubmit={handleSubmit} className="space-y-5">
                {/* Eesnimi ja Perekonnanimi kõrvuti */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="firstName">Eesnimi</Label>
                        <Input id="firstName" name="firstName" placeholder="Roger" value={formData.firstName} onChange={handleChange} required/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="lastName">Perekonnanimi</Label>
                        <Input id="lastName" name="lastName" placeholder="Purtsak" value={formData.lastName} onChange={handleChange} required />
                    </div>         
                </div>

                {/* E-posti väli ikooniga */}
                <div className="space-y-2">
                    <Label htmlFor="email">Ülikooli meil</Label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                        <Input id="email" name="email" type="email" placeholder="uniid@taltech.ee" value={formData.email} onChange={handleChange} className="pl-10" required/>
                    </div>
                    <p className="text-xs text-muted-foreground">Lubatud on ainult @taltech.ee aadressid</p>
                </div>

                {/* Parool ikooniga */}
                <div className="space-y-2">
                    <Label htmlFor="password">Parool</Label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                        <Input id="password" name="password" type="password" placeholder="••••••••" value={formData.password} onChange={handleChange} className="pl-10" required/>
                    </div>
                </div>

                {/* Parooli kinnitamine ikooniga (UUS!) */}
                <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Kinnita parool</Label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                        <Input id="confirmPassword" name="confirmPassword" type="password" placeholder="••••••••" value={formData.confirmPassword} onChange={handleChange} className="pl-10" required/>
                    </div>
                </div>

                {/* Veateade */}
                {error && <p className="text-sm text-destructive bg-destructive/10 p-3 rounded-xl">{error}</p>}

                {/* Nupp */}
                <Button type="submit" variant="cherry" className="w-full" size="lg" disabled={isLoading}>
                    {isLoading ? "Konto loomine..." : "Loo Konto"}
                    <ArrowRight className="h-4 w-4 ml-2"/>
                </Button>
            </form>

            <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                    Konto juba olemas?{" "}
                    <Link href="/login" className="text-cherry font-medium hover:underline">Logi sisse</Link>
                </p>
            </div>
        </div> 

        {/* Alumine usaldusmärgis (Trust Indicator) */}
        <p className="text-center text-xs text-muted-foreground mt-6">
            🎓 Eksklusiivselt ainult TalTechi tudengitele
        </p>
    </div>
);
}