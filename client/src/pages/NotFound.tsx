import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Home } from "lucide-react";

/**
 * NotFound Page - 404 Error Page
 */

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary/10 to-white">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-md mx-auto">
          <div className="text-8xl font-bold text-primary mb-4">404</div>
          <h1 className="text-4xl font-bold text-primary mb-4">Page Not Found</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Sorry, the page you're looking for doesn't exist. Let's get you back on track.
          </p>

          <div className="space-y-4">
            <Link href="/">
              <a>
                <Button size="lg" className="gap-2 w-full bg-primary hover:bg-primary/90">
                  <Home className="w-5 h-5" />
                  Back to Home
                </Button>
              </a>
            </Link>
            <Link href="/contact">
              <a>
                <Button size="lg" variant="outline" className="gap-2 w-full">
                  Contact Us
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </a>
            </Link>
          </div>

          <div className="mt-12 p-8 bg-accent rounded-2xl border border-border">
            <p className="text-muted-foreground">
              If you believe this is an error, please contact us and we'll help you find what you're looking for.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
