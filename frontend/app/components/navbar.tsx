// components/Navbar.tsx
import { Logo } from "./icons/lcons"

const MenuItems = ["Home", "Projects", "Blog", "Contact", "About"];

export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-8 py-6 bg-white/50 backdrop-blur-md">
            <div className="flex items-center">
                <Logo className="w-30 h-auto text-blue-600" />
            </div>

            <ul className="flex items-center gap-2 text-sm font-medium text-slate-900">
                {MenuItems.map((item, i) => (
                    <li key={item} className="flex items-center gap-2">
                        <a href={`#${item.toLowerCase()}`} className="hover:text-blue-600 transition-colors">
                            {item}
                        </a>
                        {i !== MenuItems.length - 1 && <span className="text-slate-300">/</span>}
                    </li>
                ))}
            </ul>
            
        </nav>
    );
}