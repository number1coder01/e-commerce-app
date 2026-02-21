import { useEffect, useState } from "react";
import api from "../api/axios";
import { useParams, useNavigate } from "react-router";
import { toast } from "sonner";
import { ShoppingCart, Star, ShieldCheck, Truck, ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/Button";
import ProductCard from "../components/products/ProductCard";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const res = await api.get("/products/");
      const data = res.data;
      const currentProd = data.find((item) => item._id === id);
      setProduct(currentProd);

      if (currentProd) {
        const related = data
          .filter(p => p.category === currentProd.category && p._id !== id)
          .slice(0, 4);
        setRelatedProducts(related);
      }
    } catch (err) {
      toast.error("Failed to load product");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    window.scrollTo(0, 0);
  }, [id]);

  const addToCart = async (productId = product?._id) => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      toast.error("Please login to add items to your cart");
      navigate("/login");
      return;
    }

    if (productId === product?._id) setIsAdding(true);
    try {
      await api.post("/cart/add", {
        userId,
        productId,
      });
      window.dispatchEvent(new Event("cartUpdated"));
      toast.success("Added to cart!");
    } catch (err) {
      toast.error("Failed to add to cart");
    } finally {
      if (productId === product?._id) setIsAdding(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-6xl animate-pulse">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="aspect-square bg-muted/50 rounded-3xl"></div>
          <div className="space-y-6 py-6">
            <div className="h-10 w-3/4 bg-muted/50 rounded-xl"></div>
            <div className="h-6 w-1/4 bg-muted/50 rounded-xl"></div>
            <div className="h-32 w-full bg-muted/50 rounded-xl"></div>
            <div className="h-12 w-1/2 bg-muted/50 rounded-xl"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) return <div className="text-center py-24 text-xl font-medium text-muted-foreground">Product not found.</div>;

  return (
    <div className="container mx-auto px-4 py-8 lg:px-8 max-w-7xl">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground mb-8 transition-colors w-fit">
        <ArrowLeft className="w-4 h-4" /> Back to Store
      </button>

      {/* Main Product Section */}
      <div className="grid md:grid-cols-2 gap-12 lg:gap-16 mb-24">
        {/* Image Gallery area */}
        <div className="relative group">
          <div className="absolute inset-0 bg-primary/5 blur-3xl -z-10 rounded-full scale-90 group-hover:scale-105 transition-transform duration-700"></div>
          <div className="aspect-square bg-white border rounded-3xl p-8 shadow-sm flex items-center justify-center overflow-hidden relative">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-contain mix-blend-multiply hover:scale-110 transition-transform duration-700"
            />
            {product.stock < 10 && product.stock > 0 && (
              <div className="absolute top-6 left-6 bg-orange-100 text-orange-700 px-3 py-1 text-sm font-bold rounded-full">
                Only {product.stock} left in stock
              </div>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col py-4">
          <div className="mb-2 shrink-0">
            <span className="text-sm font-semibold tracking-wider text-primary uppercase">{product.category}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground mb-4 leading-tight">{product.title}</h1>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1">
              {Array(5).fill(0).map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < 4 ? "fill-primary text-primary" : "fill-muted text-muted"}`} />
              ))}
            </div>
            <span className="text-sm text-muted-foreground font-medium underline underline-offset-4 cursor-pointer hover:text-foreground transition-colors">128 Reviews</span>
          </div>

          <div className="text-4xl font-bold text-foreground mb-8">
            ${product.price.toFixed(2)}
          </div>

          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            {product.description || "Experience premium quality and seamless performance with this top-tier product, thoughtfully designed to improve your daily routine."}
          </p>

          <div className="space-y-6 pt-6 border-t mb-10">
            <div className="flex items-start gap-4 text-sm font-medium text-muted-foreground">
              <Truck className="w-5 h-5 text-primary shrink-0" />
              <span>Free Standard Delivery on orders over $500. Expected delivery: 3-5 business days.</span>
            </div>
            <div className="flex items-start gap-4 text-sm font-medium text-muted-foreground">
              <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
              <span>1-Year Manufacturer Warranty included. Easy 30-day returns.</span>
            </div>
          </div>

          <div className="mt-auto pt-4 flex gap-4 w-full">
            <Button
              size="lg"
              className="flex-1 h-14 text-base rounded-xl"
              onClick={() => addToCart(product._id)}
              disabled={product.stock === 0 || isAdding}
            >
              {isAdding ? "Adding..." : (
                <div className="flex items-center justify-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  <span>{product.stock === 0 ? "Out of Stock" : "Add to Cart"}</span>
                </div>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="pt-16 border-t border-muted/50">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-foreground tracking-tight">You might also like</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(prod => (
              <ProductCard key={prod._id} product={prod} addToCart={addToCart} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
