import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { toast } from "sonner";
import { Package2, ArrowRight } from "lucide-react";
import api from "../api/axios";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await api.post("/auth/login", form);
      // Save Token to localStorage
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.user.id);
      localStorage.setItem("userRole", res.data.user.role);

      // Dispatch auth event to update navbar
      window.dispatchEvent(new Event("authUpdated"));

      toast.success("Welcome back!", {
        description: "You have successfully logged in."
      });

      // Redirect to Home Page
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (err) {
      toast.error("Login Failed", {
        description: err.response?.data?.message || "Invalid email or password."
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full flex min-h-[calc(100vh-4rem)] bg-background">
      {/* Auth Form Side */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          <div className="flex flex-col space-y-2 text-center mb-4">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Sign in</h1>
            <p className="text-sm text-muted-foreground w-full">
              Enter your email and password to access your account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 w-full">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="email">
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="m@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="password">
                  Password
                </label>
                <Link to="#" className="text-sm font-medium text-primary hover:underline">
                  Forgot password?
                </Link>
              </div>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>

            <Button className="w-full mt-6" type="submit" disabled={isLoading}>
              {isLoading ? "Signing in..." : (
                <div className="flex items-center gap-2">
                  Sign in <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </Button>
          </form>

          <p className="px-8 text-center text-sm text-muted-foreground pt-4 border-t">
            Don't have an account?{" "}
            <Link to="/signup" className="underline underline-offset-4 hover:text-primary font-medium">
              Sign up
            </Link>
          </p>
        </div>
      </div>

      {/* Hero Visual Side */}
      <div className="hidden bg-muted lg:block lg:w-1/2 relative bg-primary/5">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-primary/5 to-transparent border-l"></div>
        <div className="relative h-full flex flex-col p-12 justify-center ml-12 z-10">
          <div className="flex items-center gap-2 font-bold justify-start text-3xl mb-8 text-primary">
            <Package2 className="h-8 w-8" />
            Kaartik's Store
          </div>
          <h2 className="text-4xl font-bold tracking-tight mb-4 text-foreground/90 leading-tight">
            Discover a <br />
            better way to shop.
          </h2>
          <p className="text-lg text-muted-foreground max-w-md">
            The premium destination for all your needs. Seamless cart logic, beautiful layouts, and instant checkout.
          </p>

          <div className="mt-12 flex gap-4">
            {/* Decorative grid */}
            <div className="grid grid-cols-2 gap-4 w-64 opacity-60">
              <div className="h-24 rounded-2xl bg-primary/20 backdrop-blur-md"></div>
              <div className="h-24 rounded-2xl bg-background border shadow-sm"></div>
              <div className="h-24 rounded-2xl bg-background border shadow-sm"></div>
              <div className="h-24 rounded-2xl bg-primary/20 backdrop-blur-md"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}