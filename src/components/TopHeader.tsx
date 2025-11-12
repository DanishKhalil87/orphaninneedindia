import { Phone, Facebook, Twitter, Instagram, Youtube, UserCircle } from "lucide-react";
import { Link } from "react-router-dom";

const TopHeader = () => {
  return (
    <div className="bg-secondry text-secondry-foreground py-2 border-b border-primary/20">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          {/* Donation Helpline */}
          <div className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="hidden md:inline text-xs sm:text-sm">Donation Helpline:</span>
            <a href="tel:+911234567890" className="font-semibold hover:text-accent transition-smooth text-xs sm:text-sm">
              +91 123 456 7890
            </a>
          </div>

          {/* Right Side - Social & Portal */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Social Icons */}
            <div className="flex items-center gap-2 sm:gap-3">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-accent transition-smooth"
                aria-label="Facebook"
              >
                <Facebook className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-accent transition-smooth"
                aria-label="Twitter"
              >
                <Twitter className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-accent transition-smooth"
                aria-label="Instagram"
              >
                <Instagram className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-accent transition-smooth"
                aria-label="YouTube"
              >
                <Youtube className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </a>
            </div>

            {/* Donor Portal Link */}
            <Link 
              to="/donor-portal" 
              className="flex items-center gap-1.5 px-2 sm:px-3 py-1 bg-accent text-accent-foreground rounded-full hover:bg-accent/90 transition-smooth font-medium text-xs sm:text-sm"
            >
              <UserCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Donor Portal</span>
              <span className="sm:hidden">Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
