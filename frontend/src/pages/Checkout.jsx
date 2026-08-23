import { useState, useEffect, useCallback } from "react";
import api from "../api/axios";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { Button } from "../components/ui/Button";
import { CheckCircle2, CreditCard, Truck, AlertCircle } from "lucide-react";
import { cn } from "../lib/utils";

const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID;

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export default function Checkout() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [cart, setCart] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isPlacing, setIsPlacing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('COD');

  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }

    const fetchData = async () => {
      try {
        const [cartRes, addrRes] = await Promise.all([
          api.get(`/cart/${userId}`),
          api.get(`/address/${userId}`)
        ]);
        setCart(cartRes.data);
        setAddresses(addrRes.data);
        if (addrRes.data.length > 0) {
          setSelectedAddress(addrRes.data[0]);
        }
      } catch (err) {
        toast.error("Failed to load checkout data");
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [userId, navigate]);

  const items = cart?.items || [];
  const total = items.reduce((sum, item) => sum + item.productId.price * item.quantity, 0);
  const shipping = total > 500 ? 0 : 25;
  const tax = total * 0.08;
  const finalTotal = items.length > 0 ? total + shipping + tax : 0;

  const handleRazorpayPayment = useCallback(async (orderId) => {
    const isLoaded = await loadRazorpayScript();
    if (!isLoaded) {
      toast.error("Razorpay SDK failed to load. Are you online?");
      setIsPlacing(false);
      return;
    }

    try {
      // Create order on our backend
      const intentRes = await api.post("/payment/create-order", { orderId: orderId });
      const { id: razorpayOrderId, amount, currency } = intentRes.data;

      const options = {
        key: RAZORPAY_KEY_ID,
        amount: amount.toString(),
        currency: currency,
        name: "Kaartik's Store",
        description: "Test Transaction",
        order_id: razorpayOrderId,
        handler: async function (response) {
          try {
            // Verify payment signature
            const verifyRes = await api.post("/payment/verify-payment", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              orderId: orderId,
            });

            if (verifyRes.status === 200) {
              toast.success("Payment successful!");
              navigate(`/order-success/${orderId}`);
            }
          } catch (err) {
            toast.error("Payment verification failed. Please contact support.");
          }
        },
        prefill: {
          name: selectedAddress.fullName,
          contact: selectedAddress.phone,
        },
        theme: {
          color: "#0f172a",
        },
        modal: {
          ondismiss: function () {
            toast.error("Payment cancelled.");
            setIsPlacing(false);
          },
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (err) {
      toast.error("Failed to initialize payment");
      setIsPlacing(false);
    }
  }, [navigate, selectedAddress]);

  const placeOrder = async () => {
    if (!selectedAddress) {
      toast.error("Please select a delivery address");
      return;
    }

    setIsPlacing(true);
    try {
      const res = await api.post("/order/place", {
        userId,
        address: selectedAddress,
        paymentMethod,
      });
      // Reset cart count in navbar
      window.dispatchEvent(new Event("cartUpdated"));

      // The backend has a typo and returns "ordeId" instead of "orderId"
      const confirmedOrderId = res.data.ordeId || res.data.orderId;

      if (paymentMethod === 'Razorpay') {
        await handleRazorpayPayment(confirmedOrderId);
      } else {
        toast.success("Order placed successfully!");
        navigate(`/order-success/${confirmedOrderId}`);
      }
    } catch (err) {
      toast.error("Failed to place order");
      setIsPlacing(false);
    }
  };

  if (isLoading) return (
    <div className="container mx-auto px-4 py-12 max-w-5xl animate-pulse">
      <div className="h-20 bg-muted/50 rounded-2xl mb-12"></div>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="h-64 bg-muted/50 rounded-3xl"></div>
          <div className="h-24 bg-muted/50 rounded-3xl"></div>
        </div>
        <div className="h-96 bg-muted/50 rounded-3xl"></div>
      </div>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Progress Bar */}
      <div className="flex items-center justify-between mb-12 relative px-4 sm:px-24">
        <div className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-full max-w-[calc(100%-8rem)] h-1 bg-primary -z-10"></div>

        <div className="flex flex-col items-center gap-2">
          <Link to="/cart" className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold shadow-sm hover:opacity-90">
            <CheckCircle2 className="w-5 h-5" />
          </Link>
          <span className="text-xs font-medium text-foreground">Cart</span>
        </div>

        <div className="flex flex-col items-center gap-2">
          <Link to="/checkout-address" className="w-10 h-10 rounded-full bg-primary text-primary-foreground shadow-sm flex items-center justify-center font-bold hover:opacity-90">
            <CheckCircle2 className="w-5 h-5" />
          </Link>
          <span className="text-xs font-medium text-foreground">Delivery</span>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground shadow-sm shadow-primary/30 flex items-center justify-center font-bold ring-4 ring-primary/20">
            3
          </div>
          <span className="text-xs font-bold text-primary">Payment</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-background border rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2 text-foreground">
                <Truck className="w-5 h-5 text-primary" /> Delivery Options
              </h2>
              <Link to="/checkout-address">
                <Button variant="ghost" size="sm">Add New</Button>
              </Link>
            </div>

            {addresses.length === 0 ? (
              <div className="text-center py-8 bg-muted/30 rounded-2xl border border-dashed">
                <AlertCircle className="w-8 h-8 mx-auto text-muted-foreground mb-3 opacity-50" />
                <p className="text-muted-foreground mb-4">You have no saved addresses.</p>
                <Link to="/checkout-address">
                  <Button>Add Delivery Address</Button>
                </Link>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                  <label
                    key={addr._id}
                    className={cn(
                      "flex flex-col p-4 border rounded-2xl cursor-pointer transition-all",
                      selectedAddress?._id === addr._id
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "hover:border-muted-foreground/30 bg-background"
                    )}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-semibold text-foreground">{addr.fullName}</span>
                      <input
                        type="radio"
                        name="address"
                        checked={selectedAddress?._id === addr._id}
                        onChange={() => setSelectedAddress(addr)}
                        className="w-4 h-4 text-primary focus:ring-primary"
                      />
                    </div>
                    <p className="text-sm text-muted-foreground flex-1 mb-2 line-clamp-2">
                      {addr.addressLine}, {addr.city}, {addr.state} - {addr.pincode}
                    </p>
                    <p className="text-sm text-foreground font-medium flex items-center gap-1.5 mt-auto">
                      <span className="text-muted-foreground">📞</span> {addr.phone}
                    </p>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="bg-background border rounded-3xl p-6 shadow-sm">
            <h2 className="text-xl font-bold flex items-center gap-2 mb-4 text-foreground">
              <CreditCard className="w-5 h-5 text-primary" /> Payment Method
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <label
                className={cn(
                  "flex items-center gap-3 p-4 border rounded-2xl cursor-pointer transition-all",
                  paymentMethod === 'COD'
                    ? "border-primary bg-primary/5 ring-1 ring-primary"
                    : "hover:border-muted-foreground/30 bg-background"
                )}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'COD'}
                  onChange={() => setPaymentMethod('COD')}
                  className="w-4 h-4 text-primary focus:ring-primary"
                />
                <span className="font-semibold text-foreground">Cash on Delivery</span>
              </label>
              <label
                className={cn(
                  "flex items-center gap-3 p-4 border rounded-2xl cursor-pointer transition-all",
                  paymentMethod === 'Razorpay'
                    ? "border-primary bg-primary/5 ring-1 ring-primary"
                    : "hover:border-muted-foreground/30 bg-background"
                )}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'Razorpay'}
                  onChange={() => setPaymentMethod('Razorpay')}
                  className="w-4 h-4 text-primary focus:ring-primary"
                />
                <span className="font-semibold text-foreground">Online Payment (Razorpay)</span>
              </label>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-background border rounded-3xl p-6 shadow-sm sticky top-24">
          <h2 className="text-xl font-bold mb-6 text-foreground border-b pb-4">Review Order</h2>

          <div className="flex flex-col gap-3 mb-6 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
            {items.map(item => (
              <div key={item.productId._id} className="flex items-center gap-3">
                <div className="w-12 h-12 bg-muted/30 rounded-lg p-1 shrink-0">
                  <img src={item.productId.image} alt={item.productId.title} className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{item.productId.title}</p>
                  <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <span className="text-sm font-semibold text-foreground">${(item.productId.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-4 mb-6 pt-4 border-t">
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
              <span className="font-bold text-lg text-primary">${finalTotal.toFixed(2)}</span>
            </div>
          </div>

          <Button
            size="lg"
            onClick={placeOrder}
            className="w-full h-12 text-base rounded-xl"
            disabled={isPlacing || !selectedAddress || items.length === 0}
          >
            {isPlacing ? "Processing..." : "Confirm & Place Order"}
          </Button>

          <p className="text-xs text-muted-foreground text-center mt-4 px-2 hover:text-foreground transition-colors">
            By placing your order, you agree to Kaartik's Store Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
