import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo-footer.svg";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center mb-4">
              <img src={logo} alt="Orphans in Need India" className="h-12 w-auto brightness-0 invert" />
            </div>
            <p className="text-primary-foreground/80 text-sm mb-4">
              Transforming lives of orphaned and vulnerable children across India since 2003. 
              Together, we build hope and create lasting change.
            </p>
            <div className="flex gap-3">
              <a href="#" className="hover:text-accent transition-smooth">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-smooth">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-smooth">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition-smooth">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/our-work" className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth text-sm">
                  Our Work
                </Link>
              </li>
              <li>
                <Link to="/appeals" className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth text-sm">
                  Appeals
                </Link>
              </li>
              <li>
                <Link to="/get-involved" className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth text-sm">
                  Get Involved
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth text-sm">
                  Blogs
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/faqs" className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth text-sm">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth text-sm">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/donate" className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth text-sm">
                  Donate Now
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth text-sm">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Get in Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-primary-foreground/80">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>123 Charity Lane, Mumbai, Maharashtra, India</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-primary-foreground transition-smooth">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a href="mailto:info@orphansinneed.in" className="hover:text-primary-foreground transition-smooth">
                  info@orphansinneed.in
                </a>
              </li>
            </ul>

            {/* Trust Badges */}
            <div className="mt-6 pt-6 border-t border-primary-foreground/20">
              <p className="text-xs text-primary-foreground/60 mb-2">We Accept:</p>
              <div className="flex gap-2 flex-wrap">
                <div className="bg-primary-foreground/10 px-3 py-1 rounded text-xs">Visa</div>
                <div className="bg-primary-foreground/10 px-3 py-1 rounded text-xs">Mastercard</div>
                <div className="bg-primary-foreground/10 px-3 py-1 rounded text-xs">UPI</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/80">
            <p>© 2024 Orphans in Need India. All rights reserved.</p>
            <p>Registered Charity • 80G Tax Exemption Available</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
