import { useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Eye, EyeOff, ShoppingBag } from "lucide-react";
import { useToast } from "./hooks/use-toast";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { toast } = useToast();
 const handleSubmit = (e) => {
    e.preventDefault();
    toast({ title: "Welcome back!", description: "Redirecting to your dashboard..." });
  };

  return (
    <Layout>
      <section className="pt-32 pb-20 bg-gradient-hero min-h-screen flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mx-auto mb-4 shadow-glow">
                <ShoppingBag className="w-7 h-7 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-display font-bold text-foreground mb-2">Welcome Back</h1>
              <p className="text-muted-foreground">Log in to your SokoPoa account</p>
            </div>

            <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 border border-border shadow-card space-y-5">
              <div>
                <Label htmlFor="email">Email or Phone</Label>
                <Input id="email" type="text" placeholder="you@example.com" className="mt-2"
                  value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link to="#" className="text-sm text-primary hover:underline">Forgot password?</Link>
                </div>
                <div className="relative mt-2">
                  <Input id="password" type={showPassword ? "text" : "password"} placeholder="••••••••"
                    value={password} onChange={(e) => setPassword(e.target.value)} required />
                  <button type="button" onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <Button type="submit" className="w-full bg-gradient-primary text-primary-foreground py-5">Log In</Button>

              <p className="text-center text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link to="/register" className="text-primary font-medium hover:underline">Sign up</Link>
              </p>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Login;
