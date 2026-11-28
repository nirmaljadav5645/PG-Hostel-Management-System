import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BedDouble, ShieldCheck, Wifi, Utensils } from "lucide-react";
import axiosClient from "../../api/axiosClient";
import Navbar from "../../components/common/Navbar";
import StatusBadge from "../../components/common/StatusBadge";
import { useAuth } from "../../context/AuthContext";

const HomePage = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated, isAdmin } = useAuth();

  useEffect(() => {
    axiosClient
      .get("/rooms")
      .then((res) => setRooms(res.data))
      .catch(() => setRooms([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-gradient-to-br from-indigo-700 to-indigo-900 text-white py-16 px-4">
        <div className="max-w-5xl mx-auto text-center space-y-5">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Comfortable, Safe & Affordable PG Living
          </h1>
          <p className="text-indigo-100 max-w-2xl mx-auto text-base sm:text-lg">
            Browse real-time bed availability, apply online in seconds, track monthly rent receipts,
            and get maintenance issues resolved fast.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            {isAuthenticated ? (
              <Link
                to={isAdmin ? "/admin/dashboard" : "/student/dashboard"}
                className="px-6 py-3 bg-white text-indigo-700 font-semibold rounded-lg shadow hover:bg-indigo-50 transition"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className="px-6 py-3 bg-white text-indigo-700 font-semibold rounded-lg shadow hover:bg-indigo-50 transition"
                >
                  Apply for a Bed
                </Link>
                <Link
                  to="/login"
                  className="px-6 py-3 border border-indigo-300 text-white font-semibold rounded-lg hover:bg-indigo-800 transition"
                >
                  Tenant / Admin Login
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border flex items-start gap-3">
          <Wifi className="w-6 h-6 text-indigo-600 shrink-0" />
          <div>
            <h3 className="font-semibold">High-Speed Wi-Fi</h3>
            <p className="text-sm text-slate-500">24/7 fiber connectivity across all floors.</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border flex items-start gap-3">
          <Utensils className="w-6 h-6 text-indigo-600 shrink-0" />
          <div>
            <h3 className="font-semibold">Hygienic Mess & Dining</h3>
            <p className="text-sm text-slate-500">Home-style meals with weekly menu updates.</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border flex items-start gap-3">
          <ShieldCheck className="w-6 h-6 text-indigo-600 shrink-0" />
          <div>
            <h3 className="font-semibold">24/7 Warden & Security</h3>
            <p className="text-sm text-slate-500">Biometric entry & transparent digital billing.</p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-800">Available Rooms & Tariff</h2>
          <span className="text-sm text-slate-500">{rooms.length} Rooms Listed</span>
        </div>

        {loading ? (
          <p className="text-slate-500">Loading rooms...</p>
        ) : rooms.length === 0 ? (
          <div className="bg-white p-8 rounded-xl border text-center text-slate-500">
            No rooms have been added yet. Log in as Admin to add rooms!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {rooms.map((room) => (
              <div key={room.id} className="bg-white rounded-xl border p-5 flex flex-col justify-between shadow-sm">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1.5 font-bold text-lg text-slate-800">
                      <BedDouble className="w-5 h-5 text-indigo-600" />
                      Room {room.roomNumber}
                    </span>
                    <StatusBadge status={room.status} />
                  </div>
                  <p className="text-xs text-slate-500 mb-3">
                    Floor {room.floor} • {room.roomType} Sharing
                  </p>
                  <p className="text-2xl font-extrabold text-indigo-600 mb-3">
                    ₹{room.monthlyRent}
                    <span className="text-xs font-normal text-slate-500"> / bed / month</span>
                  </p>
                  <p className="text-sm text-slate-600 mb-2">
                    <strong>Beds Vacant:</strong> {room.availableBeds} of {room.totalCapacity}
                  </p>
                  {room.amenities && (
                    <p className="text-xs text-slate-500 bg-slate-50 p-2 rounded-lg">
                      {room.amenities}
                    </p>
                  )}
                </div>

                <Link
                  to={isAuthenticated ? "/student/rooms" : "/register"}
                  className={`mt-4 block text-center py-2 rounded-lg text-sm font-medium transition ${
                    room.status === "AVAILABLE"
                      ? "bg-indigo-600 text-white hover:bg-indigo-700"
                      : "bg-slate-100 text-slate-400 pointer-events-none"
                  }`}
                >
                  {room.status === "AVAILABLE" ? "Book This Room" : "Currently Full"}
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
