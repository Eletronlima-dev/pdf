import { Link } from "wouter";
import { Calculator } from "lucide-react";

interface HamburgerMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HamburgerMenu({ isOpen, onClose }: HamburgerMenuProps) {

  const handleLinkClick = () => {
    onClose();
  };

  return (
    <>
      {/* Menu Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={onClose}
        />
      )}

      {/* Side Menu */}
      <div className={`menu-slide fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-40 pt-20 ${isOpen ? 'active' : ''}`}>
        <nav className="px-6 py-4">
          <ul className="space-y-4">
            <li>
              <Link href="/orcamento" className="flex items-center space-x-3 text-tech-gray hover:lima-green transition-colors py-3 px-4 rounded-lg hover:bg-gray-50" onClick={handleLinkClick}>
                <Calculator className="text-xl" />
                <span className="text-lg font-medium">Solicitar Orçamento</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
