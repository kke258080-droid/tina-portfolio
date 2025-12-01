import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export function Header({ onNavigate, currentPage }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: '作品 Work' },
    { id: 'about', label: '關於 About' },
    { id: 'contact', label: '聯絡 Contact' },
  ];

  const handleNavClick = (pageId: string) => {
    onNavigate(pageId);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-neutral-100 ${currentPage === 'project' ? 'hidden' : ''}`}>
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div
          className="font-bold text-xl tracking-tighter cursor-pointer z-50"
          onClick={() => handleNavClick('home')}
        >
          👩🏻 TINA.DESIGN
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-sm tracking-wide transition-colors hover:text-black ${currentPage === item.id ? "text-black font-medium" : "text-neutral-500"
                }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden z-50 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Nav Overlay */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-0 left-0 w-full h-screen bg-white flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-2xl font-light ${currentPage === item.id ? "text-black" : "text-neutral-400"
                  }`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </div>
    </header>
  );
}
