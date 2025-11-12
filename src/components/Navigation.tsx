import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown, Heart, Snowflake, Users, GraduationCap, Home, Hammer, BookOpen, Apple, Droplet, Stethoscope, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import TopHeader from "@/components/TopHeader";
import CartDrawer from "@/components/CartDrawer";
import { useCart } from "@/contexts/CartContext";
import logo from "@/assets/logo.png";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [appealsOpen, setAppealsOpen] = useState(false);
  const [ourWorkOpen, setOurWorkOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { itemCount } = useCart();

  const appeals = [
    { name: "Winter", href: "/appeal/winter-emergency", icon: Snowflake },
    { name: "Widow Family Sponsorship", href: "/appeals/widow-sponsorship", icon: Users },
    { name: "School Project", href: "/appeals/school-project", icon: GraduationCap },
    { name: "Orphanages", href: "/appeals/orphanages", icon: Home },
    { name: "Build a Home for a Widow", href: "/appeals/build-home", icon: Hammer },
  ];

  const ourWork = [
    { name: "Orphan Sponsorship", href: "/work/orphan-sponsorship", icon: Heart },
    { name: "Food Aid", href: "/work/food-aid", icon: Apple },
    { name: "Water Aid", href: "/work/water-aid", icon: Droplet },
    { name: "Education", href: "/work/education", icon: BookOpen },
    { name: "Medical Aid", href: "/work/medical-aid", icon: Stethoscope },
    { name: "Orphan Care Program", href: "/work/orphan-care", icon: Users },
  ];

  return (
    <>
      <TopHeader />
      <nav className="sticky top-0 z-50 w-full bg-primary border-b shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center transition-smooth hover:opacity-80">
            <img src={logo} alt="Orphans in Need India" className="h-12 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            <Link to="/about" className="text-sm font-bold text-background hover:text-secondry transition-smooth">
              About Us
            </Link>

            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm font-bold bg-primary text-background">Appeals</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4">
                      {appeals.map((appeal) => (
                        <li key={appeal.name}>
                          <NavigationMenuLink asChild>
                            <Link
                              to={appeal.href}
                              className="group block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-smooth hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <div className="flex items-center gap-3">
                                <appeal.icon className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                                <div className="text-sm font-medium leading-none">{appeal.name}</div>
                              </div>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm font-bold bg-primary text-background">Our Work</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                      {ourWork.map((work) => (
                        <li key={work.name}>
                          <NavigationMenuLink asChild>
                            <Link
                              to={work.href}
                              className="group block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-smooth hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <div className="flex items-center gap-3">
                                <work.icon className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                                <div className="text-sm font-medium leading-none">{work.name}</div>
                              </div>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <Link to="/get-involved" className="text-sm font-bold text-background hover:text-primary transition-smooth">
              Get Involved
            </Link>
            <Link to="/faqs" className="text-sm font-bold text-background hover:text-primary transition-smooth">
              FAQ's
            </Link>
            <Link to="/blogs" className="text-sm font-bold text-background hover:text-primary transition-smooth">
              Blogs
            </Link>
            <Link to="/contact" className="text-sm font-bold text-background hover:text-primary transition-smooth">
              Contact Us
            </Link>

            {/* Cart Trigger */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingCart className="h-5 w-5 text-background" />
              {itemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-accent">
                  {itemCount}
                </Badge>
              )}
            </Button>

            <Button variant="hero" size="lg" asChild>
              <Link to="#donate">Donate Now</Link>
            </Button>
          </div>

          {/* Mobile Menu Button and Cart */}
          <div className="lg:hidden flex items-center gap-2">
            {/* Cart Trigger */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-accent">
                  {itemCount}
                </Badge>
              )}
            </Button>
            <button
              className="p-2 text-foreground hover:text-primary transition-smooth"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t animate-fade-in">
            <div className="flex flex-col gap-4">
              <Link 
                to="/about" 
                className="text-sm font-medium text-foreground hover:text-primary transition-smooth"
                onClick={() => setMobileMenuOpen(false)}
              >
                About Us
              </Link>
              
              <div className="space-y-2">
                <button
                  onClick={() => setAppealsOpen(!appealsOpen)}
                  className="flex items-center justify-between w-full text-sm font-semibold text-foreground hover:text-primary transition-smooth"
                >
                  <span>Appeals</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${appealsOpen ? 'rotate-180' : ''}`} />
                </button>
                {appealsOpen && (
                  <div className="pl-4 space-y-2 animate-fade-in">
                    {appeals.map((appeal) => (
                      <Link
                        key={appeal.name}
                        to={appeal.href}
                        className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-smooth py-1"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <appeal.icon className="h-4 w-4" />
                        {appeal.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => setOurWorkOpen(!ourWorkOpen)}
                  className="flex items-center justify-between w-full text-sm font-semibold text-foreground hover:text-primary transition-smooth"
                >
                  <span>Our Work</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${ourWorkOpen ? 'rotate-180' : ''}`} />
                </button>
                {ourWorkOpen && (
                  <div className="pl-4 space-y-2 animate-fade-in">
                    {ourWork.map((work) => (
                      <Link
                        key={work.name}
                        to={work.href}
                        className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-smooth py-1"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <work.icon className="h-4 w-4" />
                        {work.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link 
                to="/get-involved" 
                className="text-sm font-medium text-foreground hover:text-primary transition-smooth"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get Involved
              </Link>
              <Link 
                to="/faqs" 
                className="text-sm font-medium text-foreground hover:text-primary transition-smooth"
                onClick={() => setMobileMenuOpen(false)}
              >
                FAQ's
              </Link>
              <Link 
                to="/blogs" 
                className="text-sm font-medium text-foreground hover:text-primary transition-smooth"
                onClick={() => setMobileMenuOpen(false)}
              >
                Blogs
              </Link>
              <Link 
                to="/contact" 
                className="text-sm font-medium text-foreground hover:text-primary transition-smooth"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact Us
              </Link>

              <Button variant="hero" size="lg" className="w-full" asChild>
                <Link to="#donate" onClick={() => setMobileMenuOpen(false)}>Donate Now</Link>
              </Button>
            </div>
          </div>
        )}
         </div>
       </nav>
       
       {/* Single Shared Cart Drawer */}
       <CartDrawer isOpen={cartOpen} onOpenChange={setCartOpen} />
     </>
   );
 };
 
 export default Navigation;
