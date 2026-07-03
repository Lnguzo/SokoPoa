import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Eye, EyeOff, ShoppingBag, Store } from "lucide-react";
import { useToast } from "./hooks/use-toast";

const regions = ["Dar es Salaam", "Mwanza", "Arusha", "Dodoma", "Mbeya", "Morogoro", "Tanga", "Zanzibar", "Other"];

const Register = () => {
  const [searchParams] = useSearchParams();
  const defaultRole = searchParams.get("role") || "buyer";
  const [role, setRole] = useState(defaultRole);
  const [showPassword, setShowPassword] = useState(false);
  const { toast } = useToast();
const handleSubmit = (e) => {
    e.preventDefault();
    toast({ title: "Account Created!", description: `Welcome to SokoPoa! You're registered as a ${role}.` });
  };

  return (
    <Layout>
      <section className="pt-32 pb-20 bg-gradient-hero min-h-screen">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-display font-bold text-foreground mb-2">Join SokoPoa</h1>
              <p className="text-muted-foreground">Create your account and start trading</p>
            </div>

            <div className="flex bg-secondary rounded-xl p-1 mb-6">
              <button onClick={() => setRole("buyer")}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-all ${
                  role === "buyer" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"
                }`}>
                <ShoppingBag className="w-4 h-4" /> I'm a Buyer
              </button>
              <button onClick={() => setRole("seller")}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-all ${
                  role === "seller" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"
                }`}>
                <Store className="w-4 h-4" /> I'm a Seller
              </button>
            </div>

            <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 border border-border shadow-card space-y-5">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="e.g. Amina Hassan" className="mt-2" required />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" className="mt-2" required />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="+255 7XX XXX XXX" className="mt-2" required />
              </div>
              <div>
                <Label>Region</Label>
                <Select>
                  <SelectTrigger className="mt-2"><SelectValue placeholder="Select your region" /></SelectTrigger>
                  <SelectContent>
                    {regions.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              {role === "seller" && (
                <>
                  <div>
                    <Label htmlFor="business">Business Name</Label>
                    <Input id="business" placeholder="e.g. TechHub Kariakoo" className="mt-2" required />
                  </div>
                  <div>
                    <Label>Business Category</Label>
                    <Select>
                      <SelectTrigger className="mt-2"><SelectValue placeholder="What do you sell?" /></SelectTrigger>
                      <SelectContent>
                        {["Electronics", "Fashion", "Food & Groceries", "Home & Living", "Services", "Vehicles", "Other"].map((c) => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}
              <div>
                <Label htmlFor="password">Password</Label>
                <div className="relative mt-2">
                  <Input id="password" type={showPassword ? "text" : "password"} placeholder="Create a strong password" required />
                  <button type="button" onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              <Button type="submit" className="w-full bg-gradient-primary text-primary-foreground py-5">
                Create {role === "buyer" ? "Buyer" : "Seller"} Account
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link to="/login" className="text-primary font-medium hover:underline">Log in</Link>
              </p>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Register;
