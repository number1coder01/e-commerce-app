import { ArrowRight, ShoppingBag, Sparkles } from "lucide-react";
import { Button } from "../ui/Button";

export default function Hero() {
    return (
        <div className="relative overflow-hidden bg-background pt-16 pb-24 sm:pt-24 sm:pb-32 rounded-3xl mb-12 border shadow-sm group">
            {/* Animated Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            {/* Animated Blobs */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob"></div>
            <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animation-delay-4000"></div>

            {/* Glowing Center */}
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 blur-[100px] animate-pulse"></div>

            {/* Floating Elements (Decorative) */}
            <div className="hidden lg:block absolute top-20 left-10 animate-float">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/80 to-purple-500/80 backdrop-blur border border-white/20 shadow-xl flex items-center justify-center -rotate-12">
                    <Sparkles className="text-white w-6 h-6" />
                </div>
            </div>
            <div className="hidden lg:block absolute bottom-24 right-12 animate-float-delayed">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-indigo-500/80 to-blue-400/80 backdrop-blur border border-white/20 shadow-xl flex items-center justify-center rotate-12">
                    <ShoppingBag className="text-white w-8 h-8" />
                </div>
            </div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-background/80 glass text-primary mb-8 text-sm font-semibold shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    New Collection 2026
                </div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-foreground mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150 fill-mode-both">
                    Elevate Your <br className="hidden sm:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">
                        Everyday Excellence
                    </span>
                </h1>

                <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300 fill-mode-both leading-relaxed">
                    Discover handpicked premium tech designed to seamlessly integrate into your modern lifestyle. Because you deserve the best.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-500 fill-mode-both">
                    <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300">
                        Shop Collection <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full glass hover:bg-muted/50 hover:-translate-y-1 transition-all duration-300" onClick={() => document.getElementById("categories")?.scrollIntoView({ behavior: "smooth", block: "start" })}>
                        Browse Categories
                    </Button>
                </div>
            </div>
        </div>
    );
}
