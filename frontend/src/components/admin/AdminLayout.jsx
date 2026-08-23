import { Link, Outlet, useLocation } from "react-router";
import { Package, Package2, PlusCircle, LayoutDashboard, Home, FileText, BarChart3 } from "lucide-react";

export default function AdminLayout() {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground";
    };

    return (
        <div className="flex min-h-screen bg-muted/30">
            {/* Sidebar */}
            <aside className="w-64 border-r bg-background flex flex-col hidden md:flex">
                <div className="flex h-16 items-center border-b px-6">
                    <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary">
                        <Package2 className="h-6 w-6 text-primary" />
                        <span>Kaartik's Store Admin</span>
                    </Link>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link to="/admin/dashboard" className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all font-medium text-sm ${isActive('/admin/dashboard')}`}>
                        <BarChart3 className="h-4 w-4" />
                        Dashboard
                    </Link>
                    <Link to="/admin/orders" className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all font-medium text-sm ${isActive('/admin/orders')}`}>
                        <FileText className="h-4 w-4" />
                        Orders
                    </Link>
                    <Link to="/admin/products" className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all font-medium text-sm ${isActive('/admin/products')}`}>
                        <LayoutDashboard className="h-4 w-4" />
                        Products
                    </Link>
                    <Link to="/admin/products/add" className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all font-medium text-sm ${isActive('/admin/products/add')}`}>
                        <PlusCircle className="h-4 w-4" />
                        Add Product
                    </Link>
                </nav>
                <div className="p-4 border-t">
                    <Link to="/" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all">
                        <Home className="h-4 w-4" />
                        Back to Store
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto w-full">
                <div className="p-4 md:p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
