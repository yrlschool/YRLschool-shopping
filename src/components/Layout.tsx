import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, QrCode, Users, FileText, FileX, Database, Archive, Share2, Info, Menu, X, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { SCHOOL_NAME, APP_NAME } from "@/lib/config";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/", icon: Home, label: "الرئيسية" },
    { path: "/scan", icon: QrCode, label: "مسح QR" },
    { path: "/students", icon: Users, label: "التلاميذ" },
    { path: "/attendance", icon: FileText, label: "سجل الحضور" },
    { path: "/absence", icon: FileX, label: "سجل الغياب" },
    { path: "/statistics", icon: BarChart3, label: "الإحصائيات" },
    { path: "/database", icon: Database, label: "قاعدة البيانات" },
    { path: "/archives", icon: Archive, label: "الأرشيف" },
    { path: "/share", icon: Share2, label: "مشاركة" },
    { path: "/about", icon: Info, label: "من نحن" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border glass shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-3 py-2.5 sm:px-4 sm:py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl gradient-primary flex items-center justify-center shadow-lg">
                <QrCode className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h1 className="text-sm sm:text-lg font-bold text-foreground leading-tight">{SCHOOL_NAME}</h1>
                <p className="text-[10px] sm:text-xs text-muted-foreground">نظام تسجيل الحضور</p>
              </div>
            </div>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="sm:hidden p-2 rounded-lg bg-muted/50 text-foreground"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Desktop Navigation */}
      <nav className="hidden sm:block border-b border-border bg-card/50">
        <div className="container mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto scrollbar-hide">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all whitespace-nowrap",
                    "border-b-2 hover:bg-muted/50 rounded-t-lg",
                    isActive
                      ? "border-primary text-primary bg-primary/5"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="sm:hidden fixed inset-0 bg-black/50 z-40"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="sm:hidden fixed top-0 right-0 h-full w-72 bg-card border-l border-border shadow-xl z-50 overflow-y-auto"
            >
              <div className="p-4 border-b border-border gradient-primary">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                    <QrCode className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-white font-bold text-sm">{SCHOOL_NAME}</h2>
                    <p className="text-white/70 text-xs">نظام الحضور</p>
                  </div>
                </div>
              </div>
              <div className="p-3 space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                        isActive
                          ? "gradient-primary text-white shadow-lg"
                          : "text-foreground hover:bg-muted"
                      )}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Navigation */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 glass border-t border-border z-40 safe-area-bottom">
        <div className="grid grid-cols-5 gap-0.5 px-1 py-1.5">
          {navItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex flex-col items-center justify-center py-1.5 px-1 rounded-lg transition-all",
                  isActive
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive && "scale-110")} />
                <span className="text-[9px] mt-0.5 font-medium truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <main className="flex-1 container mx-auto px-3 sm:px-4 py-4 sm:py-6 pb-20 sm:pb-6">{children}</main>

      <footer className="hidden sm:block border-t border-border bg-card py-4 mt-auto">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p className="font-semibold text-foreground">{APP_NAME} - {SCHOOL_NAME}</p>
          <p className="mt-1">© 2025 نظام تسجيل الحضور - جميع الحقوق محفوظة</p>
          <p className="mt-1">
            تم التطوير بواسطة{" "}
            <Link to="/about" className="text-primary hover:underline font-medium">
              حاج جيلاني يونس
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
