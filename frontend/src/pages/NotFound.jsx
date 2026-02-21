import { Link } from "react-router";
import { Ghost, Home, ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/Button";

export default function NotFound() {
    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center p-4 text-center">
            <div className="relative mb-8">
                <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full"></div>
                <Ghost className="w-32 h-32 text-primary/80 animate-bounce" />
            </div>

            <h1 className="text-6xl md:text-8xl font-black text-foreground mb-4 tracking-tighter">
                404
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-6">
                Page Not Found
            </h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-md mx-auto">
                Oops! We searched everywhere but couldn't find the page you're looking for. It might have been moved or doesn't exist.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/">
                    <Button size="lg" className="gap-2 w-full sm:w-auto h-12 px-8 rounded-full">
                        <Home className="w-5 h-5" />
                        Back to Home
                    </Button>
                </Link>
                <Button
                    variant="outline"
                    size="lg"
                    onClick={() => window.history.back()}
                    className="gap-2 w-full sm:w-auto h-12 px-8 rounded-full bg-background"
                >
                    <ArrowLeft className="w-5 h-5" />
                    Go Back
                </Button>
            </div>
        </div>
    );
}
