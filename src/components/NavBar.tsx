import { Home, Users, BarChart3, ClipboardList, QrCode } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const NavBar = () => {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Users, label: "Members", path: "/members" },
    { icon: BarChart3, label: "Insights", path: "/insights" },
    { icon: ClipboardList, label: "Register", path: "/register" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border">
      <div className="relative max-w-md mx-auto">
        {/* QR Code Scanner Button */}
        <button className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-primary rounded-full shadow-lg flex items-center justify-center hover:bg-primary/90 transition-colors">
          <QrCode className="w-9 h-9 text-white" />
        </button>

        <div className="flex items-center justify-around px-2 py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex flex-col items-center gap-1 px-4 py-1 transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
