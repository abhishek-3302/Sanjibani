import { useState } from "react";
import { Link } from "wouter";
import { Menu, X, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import DonationButton from "@/components/DonationButton";
import { NAVIGATION, NGO_INFO } from "@shared/const";

/**
 * Header Component - Organic Minimalism Design
 * Features: Sticky navigation with glassmorphism effect, mobile menu, floating donate button
 * Color: Primary green with cream accent, soft shadows
 */
export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Main Header */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <img
              src="/images/logo.png"
              alt="Sanjibani Logo"
              className="w-16 h-16 rounded-lg object-cover group-hover:shadow-lg transition-shadow"
            />
            <div className="hidden sm:block">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Sanjibani
              </h1>
              <p className="text-sm text-muted-foreground italic font-medium">
                NGO
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {NAVIGATION.map((item: any) => (
              <Link
                key={item.path}
                href={item.path}
                className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-secondary/20 rounded-md transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/donate">
              <DonationButton variant="header" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-secondary/20 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-primary" />
            ) : (
              <Menu className="w-6 h-6 text-primary" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-white/95 backdrop-blur-sm">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
              {NAVIGATION.map((item: any) => (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-secondary/20 rounded-md transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/donate">
                <DonationButton
                  variant="header"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full mt-2"
                />
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Floating Donate Button (Mobile) */}
      <div className="fixed bottom-6 right-6 md:hidden z-40">
        <Link href="/donate">
          <Button
            size="lg"
            className="rounded-full shadow-lg hover:shadow-xl transition-all gap-2 bg-primary hover:bg-primary/90 animate-pulse hover:animate-none"
          >
            <Heart className="w-5 h-5" />
            Donate
          </Button>
        </Link>
      </div>
    </>
  );
}
