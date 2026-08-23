import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { toast } from "sonner";
import { Package2, ArrowRight } from "lucide-react";
import api from "../api/axios";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "user" });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await api.post("/auth/signup", form);
      toast.success("Account created!", {
        description: response.data.message || "You can now sign in with your new account."
      });

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      toast.error("Signup Failed", {
        description: err.response?.data?.message || "An error occurred during registration."
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full flex min-h-[calc(100vh-4rem)] bg-background">
      {/* Hero Visual Side */}
      <div className="hidden bg-muted lg:block lg:w-1/2 relative bg-primary/5">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-primary/20 via-primary/5 to-transparent border-r"></div>
        <div className="relative h-full flex flex-col p-12 justify-center items-end mr-12 z-10 text-right">
          <div className="flex items-center gap-2 font-bold justify-start text-3xl mb-8 text-primary">
            <Package2 className="h-8 w-8" />
            Kaartik's Store
          </div>
          <h2 className="text-4xl font-bold tracking-tight mb-4 text-foreground/90 leading-tight">
            Join the future <br />
            of e-commerce.
          </h2>
          <p className="text-lg text-muted-foreground max-w-md ml-auto">
            Create an account to track your orders, save your wishlist, and enjoy faster checkout experiences.
          </p>

          <div className="mt-12 flex justify-end gap-4">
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

      {/* Auth Form Side */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          <div className="flex flex-col space-y-2 text-center mb-4">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Create an account</h1>
            <p className="text-sm text-muted-foreground w-full">
              Enter your details below to get started.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 w-full">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="name">
                Full Name
              </label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="John Doe"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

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
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="password">
                Password
              </label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Create a password"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
              />
              <p className="text-[0.8rem] text-muted-foreground">
                Must be at least 6 characters long.
              </p>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="role">
                Account Type
              </label>
              <select
                id="role"
                name="role"
                value={form.role}
                onChange={handleChange}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="user">Customer</option>
                <option value="admin">Store Admin</option>
              </select>
            </div>

            <Button className="w-full mt-6" type="submit" disabled={isLoading}>
              {isLoading ? "Creating account..." : (
                <div className="flex items-center gap-2">
                  Create account <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </Button>
          </form>

          <p className="px-8 text-center text-sm text-muted-foreground pt-4 border-t">
            Already have an account?{" "}
            <Link to="/login" className="underline underline-offset-4 hover:text-primary font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}