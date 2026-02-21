import { useState, useEffect } from "react";
import api from "../api/axios";
import { Link, useNavigate } from "react-router";
import { Trash2, Minus, Plus, ShoppingCart, ArrowRight } from "lucide-react";
import { Button } from "../components/ui/Button";
import { toast } from "sonner";

export default function Cart() {
  const userId = localStorage.getItem("userId");
  const [cart, setCart] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const loadCart = async () => {
    if (!userId) {
      setIsLoading(false);
      return;
    }
    try {
      const res = await api.get(`/cart/${userId}`);
      setCart(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const removeItem = async (productId) => {
    try {
      await api.post(`/cart/remove`, { userId, productId });
      toast.success("Item removed");
      loadCart();
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err) {
      toast.error("Failed to remove item");
    }
  };

  const updateQty = async (productId, quantity) => {
    if (quantity === 0) {
      await removeItem(productId);
      return;
    }
    try {
      await api.post(`/cart/update`, { userId, productId, quantity });
      loadCart();
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err) {
      toast.error("Failed to update quantity");
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 lg:px-8 max-w-6xl w-full animate-pulse">
        <div className="h-8 w-48 bg-muted rounded mb-8"></div>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {[1, 2].map(i => <div key={i} className="h-32 bg-muted rounded-2xl"></div>)}
          </div>
          <div className="h-64 bg-muted rounded-2xl"></div>
        </div>
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="container mx-auto px-4 py-24 text-center max-w-md w-full">
        <div className="mx-auto w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
          <ShoppingCart className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Sign in to view cart</h2>
        <p className="text-muted-foreground mb-8">You need to log in to see your items and checkout.</p>
        <Link to="/login">
          <Button className="w-full h-12">Sign In</Button>
        </Link>
      </div>
    )
  }

  const items = cart?.items || [];
  const total = items.reduce((sum, item) => sum + item.productId.price * item.quantity, 0);

  const shipping = total > 500 ? 0 : 25;
  const tax = total * 0.08;
  const finalTotal = items.length > 0 ? total + shipping + tax : 0;

  return (
    <div className="container mx-auto px-4 py-8 lg:px-8 max-w-6xl w-full">
      <h1 className="text-3xl font-bold tracking-tight text-foreground mb-8">Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="text-center py-20 bg-muted/20 border border-dashed rounded-3xl">
          <div className="mx-auto w-16 h-16 bg-background shadow-sm text-muted-foreground rounded-full flex items-center justify-center mb-4">
            <ShoppingCart className="w-8 h-8 opacity-50" />
          </div>
          <h2 className="text-xl font-semibold mb-2 text-foreground">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6">Looks like you haven't added anything yet.</p>
          <Link to="/">
            <Button>Continue Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.productId._id}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 border bg-background rounded-2xl shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="w-24 h-24 shrink-0 bg-muted/30 rounded-xl p-2 flex items-center justify-center overflow-hidden">
                  <img
                    src={item.productId.image}
                    alt={item.productId.title}
                    className="max-w-full max-h-full object-contain mix-blend-multiply hover:scale-110 transition-transform duration-300"
                  />
                </div>

                <div className="flex-1 min-w-0 w-full sm:w-auto">
                  <Link to={`/product/${item.productId._id}`} className="hover:underline">
                    <h3 className="text-lg font-semibold text-foreground truncate" title={item.productId.title}>{item.productId.title}</h3>
                  </Link>
                  <p className="text-sm text-muted-foreground capitalize mb-2">{item.productId.category}</p>
                  <div className="font-bold text-foreground">${item.productId.price.toFixed(2)}</div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-0 pl-0 sm:pl-4">
                  <div className="flex items-center gap-3 border bg-muted/20 rounded-lg p-1">
                    <button
                      onClick={() => updateQty(item.productId._id, item.quantity - 1)}
                      className="p-1 hover:bg-background hover:shadow-sm rounded text-muted-foreground hover:text-foreground transition-all"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-4 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQty(item.productId._id, item.quantity + 1)}
                      className="p-1 hover:bg-background hover:shadow-sm rounded text-muted-foreground hover:text-foreground transition-all flex items-center justify-center disabled:opacity-50 disabled:hover:bg-transparent"
                      disabled={item.quantity >= item.productId.stock}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <p className="font-semibold text-right min-w-[4rem]">
                      ${(item.productId.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => removeItem(item.productId._id)}
                      className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-background border rounded-3xl p-6 shadow-sm sticky top-24">
            <h2 className="text-xl font-bold mb-6 text-foreground border-b pb-4">Order Summary</h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-muted-foreground text-sm">
                <span>Subtotal ({items.reduce((acc, i) => acc + i.quantity, 0)} items)</span>
                <span className="text-foreground font-medium">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground text-sm">
                <span>Shipping</span>
                <span className="text-foreground font-medium">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-muted-foreground text-sm">
                <span>Estimated Tax</span>
                <span className="text-foreground font-medium">${tax.toFixed(2)}</span>
              </div>

              <div className="pt-4 mt-2 border-t flex justify-between">
                <span className="font-bold text-lg text-foreground">Total</span>
                <span className="font-bold text-lg text-foreground">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <Button
              onClick={() => navigate("/checkout-address")}
              className="w-full h-12 text-base rounded-xl"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4 ml-2" />
            </Button>

            <div className="mt-5 text-xs text-center text-muted-foreground space-y-2 px-2">
              <p>Free shipping on orders over $500.</p>
              <p>Taxes calculated at checkout based on your delivery address.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
