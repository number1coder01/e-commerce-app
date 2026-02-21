import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router";
import { toast } from "sonner";
import { Package, Plus, TrendingUp, Users, DollarSign, Search, Edit, Trash2 } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    const loadProducts = async () => {
        setIsLoading(true);
        try {
            const response = await api.get("/products");
            setProducts(response.data);
        } catch (err) {
            toast.error("Failed to load products");
        } finally {
            setIsLoading(false);
        }
    }

    const deleteProduct = async (id) => {
        if (!window.confirm("Are you sure you want to delete this product?")) return;
        try {
            await api.delete(`/products/delete/${id}`);
            toast.success("Product deleted successfully!");
            loadProducts();
        } catch (err) {
            toast.error("Error deleting product");
        }
    }

    useEffect(() => {
        loadProducts();
    }, []);

    const filteredProducts = products.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
    );

    // Mock Dashboard Stats based on actual data sizes
    const totalRev = products.reduce((sum, p) => sum + (p.price * 15), 0);
    const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard Overview</h1>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-background border rounded-3xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-muted-foreground">Estimated Revenue</span>
                        <div className="p-2 bg-primary/10 text-primary rounded-xl"><DollarSign className="w-5 h-5" /></div>
                    </div>
                    <div className="text-3xl font-bold truncate">${totalRev.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1 text-green-600 font-medium"><TrendingUp className="w-3 h-3" /> +12.5% this month</p>
                </div>
                <div className="bg-background border rounded-3xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-muted-foreground">Active Products</span>
                        <div className="p-2 bg-blue-500/10 text-blue-500 rounded-xl"><Package className="w-5 h-5" /></div>
                    </div>
                    <div className="text-3xl font-bold">{products.length}</div>
                    <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1 text-green-600 font-medium"><TrendingUp className="w-3 h-3" /> +3 new this week</p>
                </div>
                <div className="bg-background border rounded-3xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-muted-foreground">Total Inventory</span>
                        <div className="p-2 bg-orange-500/10 text-orange-500 rounded-xl"><TrendingUp className="w-5 h-5" /></div>
                    </div>
                    <div className="text-3xl font-bold">{totalStock}</div>
                    <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1 text-red-600 font-medium tracking-tight">Low stock on {(products.filter(p => p.stock < 10)).length} items</p>
                </div>
                <div className="bg-background border rounded-3xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-muted-foreground">Active Customers</span>
                        <div className="p-2 bg-purple-500/10 text-purple-500 rounded-xl"><Users className="w-5 h-5" /></div>
                    </div>
                    <div className="text-3xl font-bold">1,204</div>
                    <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1 text-green-600 font-medium"><TrendingUp className="w-3 h-3" /> +18% this month</p>
                </div>
            </div>

            <div className="bg-background border rounded-3xl shadow-sm overflow-hidden flex flex-col">
                <div className="p-6 border-b flex flex-col sm:flex-row items-center justify-between gap-4 bg-muted/10">
                    <h2 className="text-xl font-bold text-foreground">Product Inventory</h2>
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                        <div className="relative w-full sm:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search products..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-9 bg-background h-10 w-full"
                            />
                        </div>
                        <Link to="/admin/products/add" className="shrink-0">
                            <Button className="h-10 px-4 rounded-xl shadow-sm">
                                <Plus className="w-4 h-4 mr-2" /> Add Product
                            </Button>
                        </Link>
                    </div>
                </div>

                <div className="overflow-x-auto w-full">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-muted-foreground uppercase bg-muted/40 border-b">
                            <tr>
                                <th className="px-6 py-4 font-semibold tracking-wider">Product</th>
                                <th className="px-6 py-4 font-semibold tracking-wider">Category</th>
                                <th className="px-6 py-4 font-semibold tracking-wider">Price</th>
                                <th className="px-6 py-4 font-semibold tracking-wider">Stock</th>
                                <th className="px-6 py-4 font-semibold tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-muted/30">
                            {isLoading ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-muted-foreground animate-pulse">Loading products data...</td>
                                </tr>
                            ) : filteredProducts.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-16 text-center text-muted-foreground flex flex-col items-center">
                                        <Package className="w-12 h-12 mb-4 opacity-20" />
                                        <p>No products found matching your search.</p>
                                    </td>
                                </tr>
                            ) : (
                                filteredProducts.map((product) => (
                                    <tr key={product._id} className="hover:bg-muted/30 transition-colors group">
                                        <td className="px-6 py-4 font-medium text-foreground flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl border bg-white p-1 shrink-0 flex items-center justify-center overflow-hidden">
                                                <img src={product.image} className="max-w-full max-h-full object-contain mix-blend-multiply" alt={product.title} />
                                            </div>
                                            <span className="truncate max-w-[200px]" title={product.title}>{product.title}</span>
                                        </td>
                                        <td className="px-6 py-4 text-muted-foreground capitalize font-medium">{product.category}</td>
                                        <td className="px-6 py-4 font-bold text-foreground">${product.price.toFixed(2)}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${product.stock >= 10 ? 'bg-green-100 text-green-700' :
                                                product.stock > 0 ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
                                                }`}>
                                                {product.stock} in stock
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right space-x-2">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Link to={`/admin/products/edit/${product._id}`}>
                                                    <Button size="icon" variant="ghost" className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                                                        <Edit className="w-4 h-4" />
                                                    </Button>
                                                </Link>
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={() => deleteProduct(product._id)}
                                                    className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}