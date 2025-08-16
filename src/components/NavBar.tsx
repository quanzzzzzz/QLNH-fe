// src/components/Navbar.tsx
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils"; // Nếu bạn dùng tailwind helper
import { useAuth } from "@/share/context/useAuth";

const navLinks = [
  { to: "/dat-ban", label: "Đặt bàn" },
  { to: "/tao-don-hang", label: "Tạo đơn hàng" },
  { to: "/quan-ly-don-hang", label: "Quản lý đơn hàng" },
  { to: "/menu", label: "Menu" },
  { to: "/thanh-toan", label: "Thanh toán" },
];

export default function Navbar() {
  const location = useLocation();
  const { user, logout } = useAuth();

  return (
    <div className="h-16 w-full bg-white shadow-md py-1 fixed top-0">
      <div className="max-w-7xl mx-auto flex justify-between gap-4 px-4">
        <div className="w-full flex items-center gap-4">
          <Link to="/">
            <img src="./images/manwah.svg" alt="" className="w-36 mr-8" />
          </Link>
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to}>
              <Button
                variant={location.pathname === link.to ? "default" : "ghost"}
                className={cn("capitalize")}
              >
                {link.label}
              </Button>
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <span className="text-sm text-muted-foreground">
                {user.name} ({user.role})
              </span>
              <Button variant="outline" onClick={logout}>
                Đăng xuất
              </Button>
            </>
          ) : (
            <Link to="/login">
              <Button>Đăng nhập</Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
