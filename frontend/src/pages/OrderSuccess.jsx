import { useParams, Link } from "react-router";
import { CheckCircle2, Package, ArrowRight, Home } from "lucide-react";
import { Button } from "../components/ui/Button";

export default function OrderSuccess() {
    const { id } = useParams();

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 animate-in fade-in zoom-in-95 duration-700">
            <div className="max-w-md w-full bg-background border rounded-3xl p-8 sm:p-12 text-center shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                    <Package className="w-64 h-64 -translate-y-1/4 translate-x-1/4" />
                </div>

                <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 relative">
                    <div className="absolute inset-0 bg-green-500/20 blur-xl rounded-full animate-pulse"></div>
                    <CheckCircle2 className="w-12 h-12 relative z-10" />
                </div>

                <h1 className="text-3xl font-extrabold text-foreground mb-4">Order Confirmed!</h1>
                <p className="text-muted-foreground mb-8 text-lg">
                    Thank you for your purchase. We've received your order and will begin processing it right away.
                </p>

                <div className="bg-muted/30 border border-dashed rounded-2xl p-6 mb-10 inline-block text-left w-full relative z-10">
                    <p className="text-sm font-medium text-muted-foreground mb-1 uppercase tracking-wider">Order Reference ID</p>
                    <p className="text-xl font-bold font-mono text-foreground break-all">{id}</p>
                </div>

                <div className="space-y-4 relative z-10">
                    <Link to="/" className="block">
                        <Button className="w-full h-14 text-base rounded-2xl" size="lg">
                            Continue Shopping <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    </Link>
                    <Link to="/" className="block">
                        <Button variant="outline" className="w-full h-14 text-base rounded-2xl border-2" size="lg">
                            <Home className="w-4 h-4 mr-2 text-muted-foreground" /> Back to Home
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}