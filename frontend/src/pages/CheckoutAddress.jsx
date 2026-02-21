import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { MapPin, CheckCircle2 } from "lucide-react";

export default function CheckoutAddress() {
    const userId = localStorage.getItem("userId");
    const navigate = useNavigate();

    useEffect(() => {
        if (!userId) {
            navigate("/login");
        }
    }, [userId, navigate]);

    const [form, setForm] = useState({
        fullName: "",
        phone: "",
        addressLine: "",
        city: "",
        state: "",
        pincode: ""
    });

    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    const saveAddress = async (e) => {
        e.preventDefault();

        // Basic validation
        if (Object.values(form).some(val => val.trim() === "")) {
            return toast.error("Please fill in all fields");
        }

        setIsLoading(true);
        try {
            await api.post("/address/add", {
                ...form,
                userId,
            });
            toast.success("Address saved!");
            navigate("/checkout");
        } catch (err) {
            toast.error("Failed to save address");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="container mx-auto px-4 py-12 max-w-3xl">
            {/* Progress Bar (Visual only) */}
            <div className="flex items-center justify-between mb-12 relative px-4 sm:px-12">
                <div className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-full max-w-[calc(100%-8rem)] h-1 bg-muted -z-10"></div>
                <div className="absolute left-16 sm:left-24 top-1/2 -translate-y-1/2 w-1/4 h-1 bg-primary -z-10 transition-all duration-500"></div>

                <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold shadow-sm">
                        <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium text-foreground">Cart</span>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground shadow-sm shadow-primary/30 flex items-center justify-center font-bold ring-4 ring-primary/20 transition-all">
                        2
                    </div>
                    <span className="text-xs font-bold text-primary">Delivery</span>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-muted text-muted-foreground flex items-center justify-center font-bold">
                        3
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">Payment</span>
                </div>
            </div>

            <div className="bg-background border rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                    <MapPin className="w-64 h-64 -translate-y-1/4 translate-x-1/4" />
                </div>

                <h1 className="text-2xl font-bold mb-2">Delivery Details</h1>
                <p className="text-muted-foreground mb-8">Tell us where you want your order delivered.</p>

                <form onSubmit={saveAddress} className="space-y-6 relative z-10">
                    <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">Full Name</label>
                            <Input
                                name="fullName"
                                placeholder="John Doe"
                                value={form.fullName}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">Phone Number</label>
                            <Input
                                name="phone"
                                type="tel"
                                placeholder="+1 234 567 890"
                                value={form.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Street Address</label>
                        <Input
                            name="addressLine"
                            placeholder="123 Shopping Avenue, Suite 4B"
                            value={form.addressLine}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="grid sm:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">City</label>
                            <Input
                                name="city"
                                placeholder="New York"
                                value={form.city}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">State / Province</label>
                            <Input
                                name="state"
                                placeholder="NY"
                                value={form.state}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">ZIP / Postal Code</label>
                            <Input
                                name="pincode"
                                placeholder="10001"
                                value={form.pincode}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="pt-6 border-t mt-8 flex justify-end">
                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full sm:w-auto px-8 h-12 text-base"
                        >
                            {isLoading ? "Saving..." : "Continue to Payment"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}