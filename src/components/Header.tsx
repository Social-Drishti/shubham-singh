import { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Shield, ChevronDown, PhoneCall } from "lucide-react";

const DROPDOWN_ITEMS = [
  { id: "police", label: "Police & Govt" },
  { id: "legal", label: "Legal Professionals" },
  { id: "corporate", label: "Corporates" },
  { id: "media", label: "Media & Press" },
];

const NAV_ITEMS = [
  { id: "", label: "Home" },
  { id: "services", label: "Services" },
  { id: "workshops", label: "Workshops" },
  { id: "articles", label: "Articles" },
  { id: "about", label: "About" },
];

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNav = (path: string) => {
    navigate(path);
    setIsOpen(false);
    setMobileServicesOpen(false);
    setShowDropdown(false);
  };

  const isActive = (path: string) => {
    if (path === "") return location.pathname === "/";
    return location.pathname.startsWith(`/${path}`);
  };

  const isDropdownActive = ["police", "legal", "corporate", "media"].some((p) => location.pathname.startsWith(`/${p}`));

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "glass-strong" : "bg-[#0D0D0D]/80 backdrop-blur-md"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3 cursor-pointer shrink-0" onClick={() => handleNav("")}>
            <div className="flex items-center justify-center w-9 h-9 bg-accent/10 border border-accent/20 text-accent rounded-md">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <span className="font-sans font-black tracking-tight text-white text-base block leading-tight">
                Shubham Ajit Singh
              </span>
              <span className="text-[9px] uppercase font-mono tracking-[0.15em] text-[#888] font-bold">
                @shubhamcyberexpert
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id === "" ? "/" : `/${item.id}`)}
                className={`px-3 py-2 text-xs font-sans font-semibold transition-all cursor-pointer rounded-md ${
                  isActive(item.id)
                    ? "bg-white/10 text-white"
                    : "text-[#777] hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            ))}

            <div ref={dropdownRef} className="relative">
              <button
                onMouseEnter={() => setShowDropdown(true)}
                onClick={() => setShowDropdown(!showDropdown)}
                className={`px-3 py-2 text-xs font-sans font-semibold transition-all cursor-pointer flex items-center gap-1 rounded-md ${
                  isDropdownActive
                    ? "bg-white/10 text-white"
                    : "text-[#777] hover:text-white hover:bg-white/5"
                }`}
              >
                Who I Help
                <ChevronDown className={`w-3 h-3 transition-transform ${showDropdown ? "rotate-180" : ""}`} />
              </button>
              {showDropdown && (
                <div
                  onMouseLeave={() => setShowDropdown(false)}
                  className="absolute top-full left-0 mt-1 w-48 glass-strong shadow-xl py-2 z-50 rounded-lg"
                >
                  {DROPDOWN_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleNav(`/${item.id}`)}
                      className={`block w-full text-left px-4 py-2.5 text-xs font-sans transition-colors cursor-pointer ${
                        location.pathname === `/${item.id}` ? "text-accent font-bold" : "text-[#888] hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => handleNav("/helpline")}
              className={`px-4 py-2 text-xs font-bold cursor-pointer flex items-center gap-1.5 transition-all rounded-md ${
                location.pathname === "/helpline"
                  ? "bg-red-500 text-white"
                  : "bg-red-500/10 text-red-300 hover:bg-red-500/20 border border-red-500/20"
              }`}
            >
              <PhoneCall className="w-3 h-3" />
              Helpline
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 text-[#888] hover:text-white hover:bg-[#1A1A1A] rounded-md focus:outline-none"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden inline-flex items-center justify-center p-2 text-[#888] hover:text-white hover:bg-[#1A1A1A] rounded-md focus:outline-none"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-white/10 max-h-[80vh] overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id === "" ? "/" : `/${item.id}`)}
                className={`block w-full text-left px-4 py-3 font-sans text-sm transition-all cursor-pointer rounded-md ${
                  isActive(item.id)
                    ? "bg-white text-black font-semibold"
                    : "text-[#888] hover:text-white hover:bg-[#1A1A1A]"
                }`}
              >
                {item.label}
              </button>
            ))}

            <div>
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="block w-full text-left px-4 py-3 font-sans text-sm text-[#888] hover:text-white hover:bg-[#1A1A1A] transition-all flex items-center justify-between cursor-pointer rounded-md"
              >
                <span>Who I Help</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
              </button>
              {mobileServicesOpen && (
                <div className="pl-4 space-y-1 mt-1 mb-2">
                  {DROPDOWN_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleNav(`/${item.id}`)}
                      className={`block w-full text-left px-4 py-2.5 font-sans text-sm transition-all cursor-pointer rounded-md ${
                        location.pathname === `/${item.id}`
                          ? "bg-white/10 text-accent font-semibold"
                          : "text-[#777] hover:text-white hover:bg-[#1A1A1A]"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-white/5 space-y-2">
              <button
                onClick={() => handleNav("/helpline")}
                className="w-full px-4 py-3 bg-red-500/10 text-red-300 text-sm font-bold cursor-pointer text-center border border-red-500/20 rounded-md flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                Helpline — got scammed?
              </button>
              <button
                onClick={() => handleNav("/contact")}
                className="w-full px-4 py-3 bg-accent text-black text-sm font-bold cursor-pointer text-center rounded-md"
              >
                General contact
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
