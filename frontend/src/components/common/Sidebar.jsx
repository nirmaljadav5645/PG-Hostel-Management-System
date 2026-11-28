import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BedDouble,
  ClipboardCheck,
  IndianRupee,
  Wrench,
  Megaphone,
  UserCircle,
  Search,
  X,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const ADMIN_LINKS = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/rooms", label: "Manage Rooms", icon: BedDouble },
  { to: "/admin/bookings", label: "Booking Requests", icon: ClipboardCheck },
  { to: "/admin/rents", label: "Rent & Payments", icon: IndianRupee },
  { to: "/admin/complaints", label: "Complaints", icon: Wrench },
  { to: "/admin/notices", label: "Notice Board", icon: Megaphone },
];

const STUDENT_LINKS = [
  { to: "/student/dashboard", label: "My Dashboard", icon: LayoutDashboard },
  { to: "/student/rooms", label: "Browse Rooms", icon: Search },
  { to: "/student/bookings", label: "My Applications", icon: ClipboardCheck },
  { to: "/student/rents", label: "My Rent & Dues", icon: IndianRupee },
  { to: "/student/complaints", label: "Complaints", icon: Wrench },
  { to: "/student/notices", label: "Notice Board", icon: Megaphone },
  { to: "/student/profile", label: "My Profile", icon: UserCircle },
];

const Sidebar = ({ isOpen, onClose }) => {
  const { isAdmin } = useAuth();
  const links = isAdmin ? ADMIN_LINKS : STUDENT_LINKS;

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 no-print ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between p-4 lg:hidden border-b">
          <span className="font-bold text-indigo-600">Menu</span>
          <button onClick={onClose} className="p-1 text-slate-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
