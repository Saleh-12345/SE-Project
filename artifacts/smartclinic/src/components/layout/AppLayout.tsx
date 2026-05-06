import { useState } from "react";
import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { LayoutDashboard, Stethoscope, CalendarDays, ClipboardList, User, LogOut, AlertCircle, Shield } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { useLocation as useWouterLocation } from "wouter";

interface AppLayoutProps {
  children: ReactNode;
}

const ROLE_LABELS: Record<string, string> = {
  patient: "Patient",
  doctor: "Doctor",
  receptionist: "Receptionist",
  admin: "Administrator",
};

const ROLE_COLORS: Record<string, string> = {
  patient: "bg-blue-100 text-blue-700",
  doctor: "bg-green-100 text-green-700",
  receptionist: "bg-purple-100 text-purple-700",
  admin: "bg-red-100 text-red-700",
};

export function AppLayout({ children }: AppLayoutProps) {
  const [location] = useLocation();
  const [, navigate] = useWouterLocation();
  const [signOutOpen, setSignOutOpen] = useState(false);
  const { user, logout } = useAuth();
  const { toast } = useToast();

  const navigation = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Find Doctors", href: "/doctors", icon: Stethoscope },
    { name: "My Appointments", href: "/appointments", icon: CalendarDays },
    { name: "Medical History", href: "/medical-history", icon: ClipboardList },
    { name: "Profile", href: "/profile", icon: User },
  ];

  const handleSignOut = async () => {
    setSignOutOpen(false);
    try {
      await logout();
      navigate("/login");
    } catch {
      toast({ title: "Sign out failed", description: "Please try again.", variant: "destructive" });
    }
  };

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "?";

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col flex-shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-sidebar-border">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center mr-3">
            <Stethoscope className="text-primary-foreground h-5 w-5" />
          </div>
          <span className="font-semibold text-lg tracking-tight text-sidebar-foreground">
            Smart Clinic
          </span>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          {navigation.map((item) => {
            const isActive = location === item.href || (location.startsWith(item.href) && item.href !== "/");
            const Icon = item.icon;

            return (
              <Link key={item.name} href={item.href}>
                <div className={`flex items-center px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                }`}>
                  <Icon className={`mr-3 h-5 w-5 flex-shrink-0 ${isActive ? "text-sidebar-accent-foreground" : "text-sidebar-foreground/50"}`} />
                  {item.name}
                </div>
              </Link>
            );
          })}

          {user?.role === "admin" && (
            <div className="mt-4 pt-4 border-t border-sidebar-border">
              <p className="px-3 text-xs font-semibold text-sidebar-foreground/40 uppercase tracking-wider mb-2">Admin</p>
              <div className="flex items-center px-3 py-2.5 rounded-md text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent/50 cursor-pointer">
                <Shield className="mr-3 h-5 w-5 flex-shrink-0 text-sidebar-foreground/50" />
                System Settings
              </div>
            </div>
          )}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center mb-3 px-2">
            <Avatar className="h-9 w-9 border border-border">
              <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="ml-3 flex flex-col min-w-0">
              <span className="text-sm font-medium text-sidebar-foreground truncate">{user?.name ?? "Loading..."}</span>
              {user?.role && (
                <span className={`text-xs px-1.5 py-0.5 rounded font-medium w-fit mt-0.5 ${ROLE_COLORS[user.role] ?? "bg-gray-100 text-gray-700"}`}>
                  {ROLE_LABELS[user.role] ?? user.role}
                </span>
              )}
            </div>
          </div>
          <button
            onClick={() => setSignOutOpen(true)}
            className="flex w-full items-center px-3 py-2 rounded-md text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut className="mr-3 h-5 w-5 flex-shrink-0" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="h-full w-full max-w-6xl mx-auto p-6 md:p-8">
          {children}
        </div>
      </main>

      {/* Sign Out Confirmation */}
      <AlertDialog open={signOutOpen} onOpenChange={setSignOutOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-destructive" />
              Sign Out
            </AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to sign out of Smart Clinic? You will need to sign in again to access your patient portal.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Stay Signed In</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleSignOut}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Yes, Sign Out
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
