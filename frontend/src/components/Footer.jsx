import { Link } from "react-router";
import { Package2 } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t bg-muted/20 py-12 mt-auto">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <Link to="/" className="flex items-center justify-center sm:justify-start gap-2 font-bold text-xl tracking-tight text-foreground">
                            <Package2 className="h-6 w-6 text-primary" />
                            <span>Kaartik's Store</span>
                        </Link>
                        <p className="text-sm text-muted-foreground w-3/4">
                            Premium e-commerce experience providing handpicked products and seamless checkout flow for the modern web.
                        </p>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-4 text-foreground">Company</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link to="#" className="hover:text-primary transition-colors">About</Link></li>
                            <li><Link to="#" className="hover:text-primary transition-colors">Careers</Link></li>
                            <li><Link to="#" className="hover:text-primary transition-colors">Contact</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-4 text-foreground">Legal</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link to="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                            <li><Link to="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                            <li><Link to="#" className="hover:text-primary transition-colors">Returns</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="container mx-auto px-4 mt-8 pt-6 border-t border-border/50 text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} Kaartik's Store. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
