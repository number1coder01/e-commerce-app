export default function SkeletonCard() {
    return (
        <div className="flex flex-col overflow-hidden rounded-2xl border bg-background p-4 shadow-sm animate-pulse">
            <div className="aspect-square rounded-xl bg-muted/60 mb-4"></div>
            <div className="flex gap-1 mb-2">
                <div className="h-3 w-16 bg-muted rounded"></div>
            </div>
            <div className="h-4 w-full bg-muted rounded mb-2"></div>
            <div className="h-4 w-2/3 bg-muted rounded mb-4"></div>
            <div className="mt-auto flex items-center justify-between">
                <div className="h-6 w-16 bg-muted rounded"></div>
                <div className="h-8 w-8 rounded-full bg-muted"></div>
            </div>
        </div>
    );
}
