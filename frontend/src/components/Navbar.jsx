import { Link, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { ShoppingCart, LogOut, Package2, LayoutDashboard } from "lucide-react";
import api from "../api/axios";
import { Button } from "./ui/Button";

export default function Navbar() {
    const navigate = useNavigate();
    const [cartCount, setCartCount] = useState(0);
    // Note: Reactively listening to localStorage changes or using a Context API is generally better for auth state
    const userId = localStorage.getItem("userId");

    useEffect(() => {
        const loadCart = async () => {
            if (!userId) return setCartCount(0);
            try {
                const res = await api.get(`/cart/${userId}`);
                const total = res.data.items.reduce(
                    (sum, item) => sum + item.quantity, 0
                );
                setCartCount(total);
            } catch (err) {
                console.error("Failed to load cart", err);
            }
        }
        loadCart();
        window.addEventListener("cartUpdated", loadCart);
        window.addEventListener("authUpdated", loadCart); // Additional manual trigger for login

        return () => {
            window.removeEventListener("cartUpdated", loadCart);
            window.removeEventListener("authUpdated", loadCart);
        }
    }, [userId]);

    const logout = () => {
        localStorage.clear();
        setCartCount(0);
        window.dispatchEvent(new Event("authUpdated"));
        navigate("/login");
    }

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/60 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 transition-all duration-300">
            <div className="container mx-auto px-4 lg:px-8 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-primary">
                    <Package2 className="h-7 w-7" />
                    <span className="hidden sm:inline-block">Kaartik's Store</span>
                </Link>

                <div className="flex items-center gap-2 sm:gap-4">
                    <Link to="/cart">
                        <Button variant="ghost" size="icon" className="relative group hover:bg-primary/10">
                            <ShoppingCart className="h-5 w-5 text-foreground group-hover:text-primary transition-colors" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground animate-in zoom-in">
                                    {cartCount}
                                </span>
                            )}
                        </Button>
                    </Link>

                    {localStorage.getItem("userRole") === "admin" && (
                        <Link to="/admin/products" className="hidden md:block">
                            <Button variant="ghost" className="gap-2">
                                <LayoutDashboard className="h-4 w-4" />
                                Dashboard
                            </Button>
                        </Link>
                    )}

                    {!userId ? (
                        <>
                            <Link to="/login" className="hidden sm:block">
                                <Button variant="ghost">Log in</Button>
                            </Link>
                            <Link to="/signup">
                                <Button>Sign up</Button>
                            </Link>
                        </>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Link to="/orders" className="hidden sm:block">
                                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                                    Orders
                                </Button>
                            </Link>
                            <Button variant="outline" size="sm" onClick={logout} className="gap-2 text-muted-foreground hover:text-foreground">
                                <LogOut className="h-4 w-4" />
                                <span className="hidden sm:inline">Logout</span>
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    )
}