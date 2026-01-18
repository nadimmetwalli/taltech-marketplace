"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button"; 
import { Input } from "@/components/ui/Input";   
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Mail, Lock, ArrowRight } from "lucide-react";
import type { LoginRequest, LoginResponse } from "@/types/auth"; 
import { useAuth } from "@/contexts/AuthContext";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const { toast } = useToast();
    const router = useRouter();
    const { login } = useAuth();

    const validateEmail = (email : string) => {
        return email.toLowerCase().endsWith("@taltech.ee");
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); //it stops the page from refreshing
        setError(""); //clears old errors

        if (!validateEmail(email)) {
            setError("Ainult @taltech.ee e-posti aadressid on lubatud.")
            return;
        }

        if (password.length < 6) {
            setError("Parool peab olema vähemalt 6 tähemärki pikk.");
            return;
        }

        setIsLoading(true);

        try {
            const requestBody: LoginRequest = {
                email: email,
                password: password
            };

            // The Fetch call: Sending data to http://localhost:8081/api/users/login
            const response = await fetch("http://localhost:8081/api/users/login", {
                method: "POST", //Post means "Sending new information"
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(requestBody), //Turns our object into a string for the internet
            });

            const data: LoginResponse = await response.json();

            if (!response.ok) {
                //If the backend says that the password was wrong
                throw new Error(data.message || "Invalid credentials");
            }

            // If success: update AuthContext to re-render Navbar immediately
            login(data);

            //2. show a success message
            toast({
                title: `Tere tulemast tagasi, ${data.user.firstName}!`,
                description: data.message || "Olete edukalt sisse logitud.",
            });

            //3. Go to home page
            router.push("/");
        } catch (err: unknown) {
            // If anything failed (internet down, wrong password, etc.)
            if (err instanceof Error) {
                setError(err.message || "Something went wrong. Please try again.");
            } else {
                setError("Something went wrong. Please try again.");
            }
        } finally {
            setIsLoading(false); //Stop the "Thinking" animation
        }
    }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
            {/*Logo */}
            <div className="text-center mb-8">
                <Link href="/" className="inline-flex items-center gap-2 font-poppins font-bold text-2xl">
                    <span className="text-cherry">TalTech</span>
                    <span className="text-foreground">Marketplace</span>
                </Link>
                <p className="text-muted-foreground mt-2">Tere tulemast tagasi!</p>
            </div>

            {/*The card: The white box holding the form */}
            <div className="bg-card rounded-3xl border border-border p-8 shadow-card">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/*email*/}
                    <div className="space-y-2">
                        <Label htmlFor="email">Ülikooli Meil</Label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                            <Input 
                                id="email"
                                type="email"
                                placeholder="uniid@taltech.ee"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)} //updates the state as the user types
                                className="pl-10"
                                required
                            />
                        </div>
                    </div>
                    {/*password*/}
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="password">Parool</Label>
                            <Link href="/forgot-password" className="text-sm text-cherry hover:underline">
                                Unustasid parooli?
                            </Link>
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="pl-10"
                                required
                            />
                        </div>
                    </div>

                    {/*Error message*/}
                    {error && (
                        <p className="text-sm text-destructive bg-destructive/10 p-3 rounded-xl">
                            {error}
                        </p>
                    )}

                    {/*Submit button*/}
                    <Button
                        type="submit"
                        variant="cherry"
                        className="w-full"
                        size="lg"
                        disabled={isLoading} // prevents double-clicking while waiting for backend
                    >
                        {isLoading ? "Sisselogimine..." : "Logi sisse"}
                        <ArrowRight className="h-4 w-4 ml-2"/>
                    </Button>
                </form>

                {/*Sign-up link*/}
                <div className="mt-6 text-center">
                    <p className="text-sm text-muted-foreground">
                        Pole veel kontot?{" "}
                        <Link href="/register" className="text-cherry font-medium hover:underline">
                            Registreeru
                        </Link>
                    </p>
                </div>
            </div>

            {/* footer */}
            <p className="text-center text-xs text-muted-foreground mt-6">
               🔒 Turvaline sisselogimine ainult kinnitatud TalTechi tudengitele.
            </p>
        </div>
    </div>
  );
};

export default Login;