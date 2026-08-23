import { useEffect, useState } from "react";
import api from "../api/axios";
import { Package, Clock, CheckCircle2, Truck, AlertCircle, RefreshCcw } from "lucide-react";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const userId = localStorage.getItem("userId");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.get('/order/myorders');
      setOrders(res.data);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
      setError("Failed to load your orders. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchOrders();
    } else {
      setLoading(false);
      setError("Please log in to view your orders.");
    }
  }, [userId]);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Placed': return <Package className="h-5 w-5 text-blue-500" />;
      case 'Pending Payment': return <Clock className="h-5 w-5 text-amber-500" />;
      case 'Paid': return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case 'Shipped': return <Truck className="h-5 w-5 text-purple-500" />;
      case 'Delivered': return <CheckCircle2 className="h-5 w-5 text-emerald-500" />;
      default: return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Placed': return "bg-blue-100 text-blue-800 border-blue-200";
      case 'Pending Payment': return "bg-amber-100 text-amber-800 border-amber-200";
      case 'Paid': return "bg-green-100 text-green-800 border-green-200";
      case 'Shipped': return "bg-purple-100 text-purple-800 border-purple-200";
      case 'Delivered': return "bg-emerald-100 text-emerald-800 border-emerald-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 flex justify-center items-center h-64">
        <RefreshCcw className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-lg text-muted-foreground">Loading your orders...</span>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-5xl">
      <div className="flex items-center gap-3 mb-8">
        <Package className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight">Your Orders</h1>
      </div>

      {error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-8 rounded-xl text-center">
          <AlertCircle className="h-10 w-10 mx-auto mb-3 text-red-400" />
          <p className="text-lg font-medium">{error}</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white border rounded-2xl p-12 text-center shadow-sm">
          <Package className="h-16 w-16 mx-auto text-muted-foreground/30 mb-4" />
          <h2 className="text-2xl font-semibold mb-2">No orders found</h2>
          <p className="text-muted-foreground mb-6">Looks like you haven't placed any orders yet.</p>
          <a href="/" className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-primary text-primary-foreground shadow hover:bg-primary/90 h-10 px-8">
            Start Shopping
          </a>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order._id} className="bg-white border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              {/* Order Header */}
              <div className="bg-slate-50 border-b p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm text-muted-foreground font-medium">Order ID:</span>
                    <span className="text-sm font-mono font-semibold bg-slate-200/50 px-2 py-0.5 rounded text-slate-700">#{order._id.substring(order._id.length - 8)}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Placed on {formatDate(order.createdAt)}
                  </div>
                </div>
                
                <div className="flex flex-col sm:items-end gap-2">
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`}>
                    {getStatusIcon(order.status)}
                    {order.status}
                  </div>
                  <div className="font-bold text-lg text-primary">
                    ₹{order.totalAmount.toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="p-4 sm:p-6">
                <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-4 border-b pb-2">Items</h3>
                <div className="space-y-4">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex gap-4 items-center">
                      <div className="h-16 w-16 rounded-md bg-slate-100 border overflow-hidden flex-shrink-0">
                        {item.productId && item.productId.images && item.productId.images.length > 0 ? (
                           <img 
                             src={item.productId.images[0].url} 
                             alt={item.productId.name} 
                             className="h-full w-full object-cover"
                           />
                        ) : (
                           <div className="h-full w-full flex items-center justify-center">
                             <Package className="h-6 w-6 text-slate-300" />
                           </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-slate-900 truncate">
                          {item.productId ? item.productId.name : "Unknown Product"}
                        </h4>
                        <div className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                          <span>Qty: {item.quantity}</span>
                          <span>&times;</span>
                          <span>₹{item.price.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="font-semibold text-slate-700 whitespace-nowrap">
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Footer / Shipping */}
              {order.address && (
                <div className="bg-slate-50/50 p-4 sm:p-6 border-t text-sm">
                  <span className="font-semibold text-slate-700">Shipping to: </span>
                  <span className="text-muted-foreground">
                    {order.address.fullName}, {order.address.addressLine1}, {order.address.city}, {order.address.state} {order.address.postalCode}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
