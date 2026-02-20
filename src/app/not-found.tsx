import Link from "next/link";
import { Search, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-narrow flex flex-col items-center justify-center py-24 text-center">
      <div className="mb-6 text-6xl font-bold text-primary/20">404</div>
      <h1 className="mb-3 text-2xl font-bold text-primary">Page Not Found</h1>
      <p className="mb-8 max-w-md text-gray-600">
        The page you are looking for does not exist or may have been moved.
      </p>
      <div className="flex gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded bg-primary px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary-light"
        >
          <Home size={16} />
          Go Home
        </Link>
        <Link
          href="/database"
          className="inline-flex items-center gap-2 rounded border-2 border-primary px-6 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white"
        >
          <Search size={16} />
          Search Database
        </Link>
      </div>
    </div>
  );
}
