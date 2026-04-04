import { Link } from "wouter";
import { Mail, MapPin, Phone, Heart } from "lucide-react";
import { NGO_INFO, NAVIGATION } from "@shared/const";

/**
 * Footer Component - Organic Minimalism Design
 * Features: Contact information, navigation links, donation CTA
 */
export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/images/logo.png"
                alt="Sanjibani Logo"
                className="w-10 h-10 rounded-lg object-cover"
              />
              <h3 className="text-lg font-bold">{NGO_INFO.name}</h3>
            </div>
            <p className="text-sm opacity-90 mb-4">{NGO_INFO.tagline}</p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center hover:bg-primary-foreground/30 transition-colors"
              >
                f
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center hover:bg-primary-foreground/30 transition-colors"
              >
                𝕏
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center hover:bg-primary-foreground/30 transition-colors"
              >
                📷
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <nav className="space-y-2">
              {NAVIGATION.slice(0, 4).map((item: any) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className="text-sm opacity-80 hover:opacity-100 transition-opacity block"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-bold mb-4">Our Work</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li className="hover:opacity-100 transition-opacity cursor-pointer">
                Education
              </li>
              <li className="hover:opacity-100 transition-opacity cursor-pointer">
                Environment
              </li>
              <li className="hover:opacity-100 transition-opacity cursor-pointer">
                Women Empowerment
              </li>
              <li className="hover:opacity-100 transition-opacity cursor-pointer">
                Health & Sanitation
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4">Get in Touch</h4>
            <div className="space-y-3 text-sm opacity-90">
              <div className="flex gap-2 items-start">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{NGO_INFO.location}</span>
              </div>
              <div className="flex gap-2 items-center">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a
                  href={`tel:${NGO_INFO.phone[0]}`}
                  className="hover:opacity-100"
                >
                  {NGO_INFO.phone[0]}
                </a>
              </div>
              <div className="flex gap-2 items-center">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a
                  href={`mailto:${NGO_INFO.email}`}
                  className="hover:opacity-100"
                >
                  {NGO_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 my-12"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm opacity-75">
            &copy; 2024 {NGO_INFO.name} NGO. All rights reserved. Registered
            under Societies Act {NGO_INFO.registrationNumber}
          </p>
          <Link
            href="/donate"
            className="flex items-center gap-2 px-4 py-2 bg-primary-foreground text-primary rounded-lg hover:shadow-lg transition-shadow font-medium"
          >
            <Heart className="w-4 h-4" />
            Support Us
          </Link>
        </div>
      </div>
    </footer>
  );
}
