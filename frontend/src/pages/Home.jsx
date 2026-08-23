import { useEffect, useState } from "react";
import api from "../api/axios";
import { Search, Filter } from "lucide-react";
import { toast } from "sonner";
import Hero from "../components/home/Hero";
import ProductCard from "../components/products/ProductCard";
import SkeletonCard from "../components/products/SkeletonCard";
import { Input } from "../components/ui/Input";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const loadProducts = async () => {
    setIsLoading(true);
    try {
      const res = await api.get(`/products?search=${search}&category=${category}`);
      setProducts(res.data);
    } catch (err) {
      console.error("Error loading products:", err);
      toast.error("Failed to load products", {
        description: err.response?.data?.message || "Please check your backend connection."
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadProducts();
    }, 300); // debounce search
    return () => clearTimeout(timer);
  }, [search, category]);

  const addToCart = async (productId) => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      toast.error("Please log in to add items to your cart.");
      return;
    }

    try {
      // The old array usage implied we should fetch latest full cart items, 
      // but only the endpoint logic needs to be respected. The API response usually gives updated cart sum.
      const res = await api.post(`/cart/add`, { userId, productId });

      // Let Navbar know
      window.dispatchEvent(new Event("cartUpdated"));
      toast.success("Added to cart!");
    } catch (err) {
      toast.error("Failed to add to cart");
    }
  };

  const categories = ["All", "Laptop", "Mobile", "Tablet"];

  return (
    <div className="container mx-auto px-4 lg:px-8 py-8">
      <Hero />

      <div id="categories" className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10 pt-4">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Featured Products</h2>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-background w-full"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 hide-scrollbar scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat === "All" ? "" : cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-300 ${(category === cat || (category === "" && cat === "All"))
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/25 scale-105"
                  : "bg-background border border-border/50 text-muted-foreground hover:border-primary/30 hover:bg-primary/5 hover:text-foreground"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {Array(10).fill(0).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {products.map((product, i) => (
            <ProductCard
              key={product._id}
              product={product}
              addToCart={addToCart}
              index={i}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-muted/20 rounded-2xl border border-dashed">
          <div className="mx-auto h-16 w-16 text-muted-foreground mb-4 opacity-50"><Filter className="w-full h-full" /></div>
          <h3 className="text-lg font-medium text-foreground mb-1">No products found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filters.</p>
          <button
            onClick={() => { setSearch(""); setCategory(""); }}
            className="mt-4 text-primary font-medium hover:underline text-sm"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
