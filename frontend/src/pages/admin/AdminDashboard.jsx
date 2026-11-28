import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BedDouble,
  Users,
  CheckCircle2,
  ClipboardList,
  IndianRupee,
  AlertCircle,
} from "lucide-react";
import axiosClient from "../../api/axiosClient";
import DashboardLayout from "../../components/common/DashboardLayout";

const AdminDashboard = () => {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    axiosClient.get("/dashboard/admin-summary").then((res) => setSummary(res.data));
  }, []);

  const cards = summary
    ? [
        { label: "Total Rooms", value: summary.totalRooms, icon: BedDouble, color: "text-indigo-600 bg-indigo-50", to: "/admin/rooms" },
        { label: "Occupied Beds", value: summary.occupiedBeds, icon: Users, color: "text-blue-600 bg-blue-50", to: "/admin/rooms" },
        { label: "Vacant Beds", value: summary.vacantBeds, icon: CheckCircle2, color: "text-emerald-600 bg-emerald-50", to: "/admin/rooms" },
        { label: "Pending Bookings", value: summary.pendingBookings, icon: ClipboardList, color: "text-amber-600 bg-amber-50", to: "/admin/bookings" },
        { label: "Pending Rent Bills", value: summary.unpaidRentCount, icon: IndianRupee, color: "text-rose-600 bg-rose-50", to: "/admin/rents" },
        { label: "Open Complaints", value: summary.openComplaints, icon: AlertCircle, color: "text-purple-600 bg-purple-50", to: "/admin/complaints" },
      ]
    : [];

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Admin Overview</h1>
        <p className="text-sm text-slate-500">Real-time occupancy, bookings, rent dues, and maintenance.</p>
      </div>

      {!summary ? (
        <p className="text-slate-500">Loading dashboard metrics...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map(({ label, value, icon: Icon, color, to }) => (
            <Link
              key={label}
              to={to}
              className="bg-white rounded-xl border p-5 flex items-center justify-between hover:shadow-md transition"
            >
              <div>
                <p className="text-sm font-medium text-slate-500">{label}</p>
                <p className="text-3xl font-extrabold text-slate-800 mt-1">{value}</p>
              </div>
              <div className={`p-3 rounded-xl ${color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};

export default AdminDashboard;
