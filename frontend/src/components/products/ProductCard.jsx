import { ShoppingCart, Star, Check } from "lucide-react";
import { Link } from "react-router";
import { Button } from "../ui/Button";
import { useState } from "react";
import { cn } from "../../lib/utils";

export default function ProductCard({ product, addToCart, index = 0 }) {
    const [isAdding, setIsAdding] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Generate a pseudo-random rating between 3.5 and 5.0 based on product ID
    const ratingValue = (3.5 + (product._id.charCodeAt(product._id.length - 1) % 15) / 10).toFixed(1);
    const filledStars = Math.round(parseFloat(ratingValue));

    const handleAddToCart = async (e) => {
        e.preventDefault();
        if (isAdding) return;
        setIsAdding(true);
        await addToCart(product._id);
        setIsAdding(false);
        setIsSuccess(true);
        setTimeout(() => setIsSuccess(false), 2000);
    };

    return (
        <Link
            to={`/product/${product._id}`}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-background p-4 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/50 hover:-translate-y-1 animate-in fade-in zoom-in-95 duration-700 fill-mode-both"
            style={{ animationDelay: `${index * 100}ms` }}
        >
            <div className="relative aspect-square overflow-hidden rounded-xl bg-muted/30 mb-4 flex items-center justify-center p-6 group-hover:bg-primary/5 transition-colors duration-500">
                <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                />
                {product.stock < 10 && product.stock > 0 && (
                    <span className="absolute top-2 left-2 rounded-full bg-orange-100 px-2 py-0.5 text-xs font-semibold text-orange-700">
                        Only {product.stock} left
                    </span>
                )}
                {product.stock === 0 && (
                    <span className="absolute top-2 left-2 rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-semibold text-destructive">
                        Out of Stock
                    </span>
                )}
            </div>

            <div className="flex flex-col flex-1">
                <div className="flex items-center gap-1 mb-2">
                    {Array(5).fill(0).map((_, i) => (
                        <Star key={i} className={cn("h-3 w-3", i < filledStars ? "fill-amber-400 text-amber-400" : "fill-muted text-muted/30")} />
                    ))}
                    <span className="text-xs text-muted-foreground ml-1">({ratingValue})</span>
                </div>
                <h3 className="font-semibold text-foreground line-clamp-2 mb-1 group-hover:text-primary transition-colors">{product.title}</h3>
                <p className="text-sm text-muted-foreground capitalize mb-4">{product.category}</p>

                <div className="mt-auto flex items-center justify-between">
                    <span className="text-lg font-bold text-foreground">${product.price}</span>
                    <Button
                        size="icon"
                        variant={isSuccess ? "secondary" : "default"}
                        disabled={product.stock === 0 || isAdding}
                        onClick={handleAddToCart}
                        className={cn("h-8 w-8 rounded-full transition-all shadow-sm group-hover:scale-110", isSuccess && "bg-green-500 text-white hover:bg-green-600")}
                    >
                        {isSuccess ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
                    </Button>
                </div>
            </div>
        </Link>
    );
}
