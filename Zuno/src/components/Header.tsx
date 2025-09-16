import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-2xl font-bold text-gray-900">zuno</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              Home
            </a>
            <div className="relative group">
              <button className="text-gray-700 hover:text-gray-900 font-medium transition-colors flex items-center gap-1">
                Pages
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>
            </div>
            <div className="relative group">
              <button className="text-gray-700 hover:text-gray-900 font-medium transition-colors flex items-center gap-1">
                Template
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>
            </div>
          </nav>

          {/* CTA Button */}
          <Button variant="green" size="lg" className="font-medium rounded-full">
            Request demo
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;