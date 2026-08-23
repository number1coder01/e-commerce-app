import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router";
import { toast } from "sonner";
import { ArrowLeft, Image as ImageIcon, DollarSign, Package, FileText, Tag, Upload } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

export default function AddProduct() {
    const [form, setForm] = useState({
        title: "",
        description: "",
        price: "",
        category: "",
        stock: "",
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Basic validation
        if (Object.values(form).some(val => val.toString().trim() === "") || !imageFile) {
            return toast.error("Please fill in all fields and select an image");
        }

        setIsLoading(true);
        try {
            const formData = new FormData();
            formData.append("title", form.title);
            formData.append("description", form.description);
            formData.append("price", Number(form.price));
            formData.append("category", form.category);
            formData.append("stock", Number(form.stock));
            formData.append("image", imageFile);

            await api.post("/products/add", formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });
            toast.success("Product added successfully!");
            navigate("/admin/products");
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to add product");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-4">
                <Link to="/admin/products">
                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                </Link>
                <h1 className="text-3xl font-bold tracking-tight text-foreground">Add New Product</h1>
            </div>

            <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-8 items-start">
                <div className="md:col-span-2 space-y-6 bg-background rounded-3xl p-6 sm:p-8 border shadow-sm">
                    <h2 className="text-xl font-bold text-foreground mb-6">General Information</h2>

                    <div className="space-y-2 relative">
                        <label className="text-sm font-medium text-foreground ml-1">Product Title</label>
                        <Input
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="e.g. Premium Wireless Headphones"
                            className="pl-10 h-12"
                            required
                        />
                        <Tag className="w-5 h-5 absolute left-3 top-[38px] text-muted-foreground" />
                    </div>

                    <div className="space-y-2 relative">
                        <label className="text-sm font-medium text-foreground ml-1">Description</label>
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            placeholder="Detailed product description..."
                            className="flex min-h-[120px] w-full rounded-xl border border-input bg-transparent px-3 py-3 pl-10 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                            required
                        />
                        <FileText className="w-5 h-5 absolute left-3 top-[38px] text-muted-foreground" />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2 relative">
                            <label className="text-sm font-medium text-foreground ml-1">Price</label>
                            <Input
                                name="price"
                                type="number"
                                min="0"
                                step="0.01"
                                value={form.price}
                                onChange={handleChange}
                                placeholder="0.00"
                                className="pl-10 h-12"
                                required
                            />
                            <DollarSign className="w-5 h-5 absolute left-3 top-[38px] text-muted-foreground" />
                        </div>
                        <div className="space-y-2 relative">
                            <label className="text-sm font-medium text-foreground ml-1">Stock</label>
                            <Input
                                name="stock"
                                type="number"
                                min="0"
                                value={form.stock}
                                onChange={handleChange}
                                placeholder="0"
                                className="pl-10 h-12"
                                required
                            />
                            <Package className="w-5 h-5 absolute left-3 top-[38px] text-muted-foreground" />
                        </div>
                    </div>

                    <div className="space-y-2 relative">
                        <label className="text-sm font-medium text-foreground ml-1">Category</label>
                        <Input
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            placeholder="e.g. Electronics, Clothing..."
                            className="pl-10 h-12"
                            required
                        />
                        <Tag className="w-5 h-5 absolute left-3 top-[38px] text-muted-foreground" />
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-background rounded-3xl p-6 border shadow-sm space-y-6">
                        <h2 className="text-xl font-bold text-foreground">Product Image</h2>

                        <div className="space-y-2 relative">
                            <label className="text-sm font-medium text-foreground ml-1">Upload Image</label>
                            <Input
                                type="file"
                                name="image"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="pl-10 pt-2"
                                required
                            />
                            <ImageIcon className="w-5 h-5 absolute left-3 top-[34px] text-muted-foreground" />
                        </div>

                        <div className="w-full aspect-square rounded-2xl border-2 border-dashed flex flex-col items-center justify-center p-4 bg-muted/10 overflow-hidden text-center relative group">
                            {imagePreview ? (
                                <img src={imagePreview} alt="Preview" className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300" />
                            ) : (
                                <>
                                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary">
                                        <Upload className="w-8 h-8" />
                                    </div>
                                    <p className="text-sm font-medium text-foreground">Image Preview</p>
                                    <p className="text-xs text-muted-foreground mt-2">Select an image file above to see the preview here.</p>
                                </>
                            )}
                        </div>
                    </div>

                    <Button type="submit" size="lg" className="w-full h-14 text-base rounded-2xl shadow-sm" disabled={isLoading}>
                        {isLoading ? "Saving..." : "Save Product"}
                    </Button>
                </div>
            </form>
        </div>
    )
}