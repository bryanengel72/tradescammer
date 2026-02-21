import Link from "next/link";
import { Search, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-narrow flex flex-col items-center justify-center py-24 text-center">
      <div className="mb-6 text-8xl font-bold text-primary/10 animate-scale-in">
        404
      </div>
      <h1 className="mb-3 text-2xl font-bold text-primary animate-fade-in-up delay-200">
        Page Not Found
      </h1>
      <p className="mb-8 max-w-md text-gray-600 animate-fade-in-up delay-300">
        The page you are looking for does not exist or may have been moved.
      </p>
      <div className="flex gap-4 animate-fade-in-up delay-500">
        <Link
          href="/"
          className="hover-lift inline-flex items-center gap-2 rounded bg-primary px-6 py-2.5 text-sm font-bold text-white"
        >
          <Home size={16} />
          Go Home
        </Link>
        <Link
          href="/database"
          className="hover-lift inline-flex items-center gap-2 rounded border-2 border-primary px-6 py-2.5 text-sm font-bold text-primary hover:bg-primary hover:text-white transition-colors"
        >
          <Search size={16} />
          Search Database
        </Link>
      </div>
    </div>
  );
}
