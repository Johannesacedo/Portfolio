import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-5 text-center">
      <p className="text-gradient font-mono text-7xl font-bold">404</p>
      <h1 className="mt-4 text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 max-w-md text-muted">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
      <Link href="/" className={buttonClasses("primary", "lg", "mt-8")}>
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to home
      </Link>
    </section>
  );
}
