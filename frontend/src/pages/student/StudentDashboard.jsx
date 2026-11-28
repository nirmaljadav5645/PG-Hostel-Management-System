import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BedDouble, IndianRupee, Megaphone, Users } from "lucide-react";
import axiosClient from "../../api/axiosClient";
import DashboardLayout from "../../components/common/DashboardLayout";

const StudentDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [myRoom, setMyRoom] = useState(null);
  const [unpaidTotal, setUnpaidTotal] = useState(0);
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    const load = async () => {
      const { data: prof } = await axiosClient.get("/users/me");
      setProfile(prof);

      if (prof.allocatedRoomId) {
        const { data: room } = await axiosClient.get("/users/my-room");
        setMyRoom(room);
      }

      const [rentsRes, noticesRes] = await Promise.all([
        axiosClient.get("/rents/my"),
        axiosClient.get("/notices/active"),
      ]);

      const dues = rentsRes.data
        .filter((r) => r.status === "UNPAID")
        .reduce((sum, r) => sum + Number(r.totalAmount), 0);
      setUnpaidTotal(dues);
      setNotices(noticesRes.data.slice(0, 3));
    };
    load();
  }, []);

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Welcome, {profile?.fullName || "Student"}
        </h1>
        <p className="text-sm text-slate-500">Your PG room, roommates, rent dues, and latest announcements.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border p-6">
          <div className="flex items-center gap-2 font-bold text-lg mb-4">
            <BedDouble className="w-5 h-5 text-indigo-600" />
            My Room Details
          </div>

          {myRoom ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-lg text-sm">
                <div>
                  <span className="text-slate-500 block text-xs">Room Number</span>
                  <strong className="text-base">Room {myRoom.roomNumber}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block text-xs">Floor / Type</span>
                  <strong>Floor {myRoom.floor} • {myRoom.roomType}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block text-xs">Monthly Rent</span>
                  <strong className="text-indigo-600">₹{myRoom.monthlyRent}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block text-xs">Check-In Date</span>
                  <strong>{profile?.checkInDate}</strong>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold flex items-center gap-1.5 mb-2">
                  <Users className="w-4 h-4 text-slate-500" />
                  Roommates ({myRoom.tenants.length})
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {myRoom.tenants.map((t) => (
                    <div key={t.id} className="border rounded-lg p-3 text-sm">
                      <p className="font-semibold">{t.fullName}</p>
                      <p className="text-xs text-slate-500">{t.collegeOrCompany} • {t.phone}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-medium text-amber-800 mb-2">No Room Allocated Yet</p>
              <p className="text-sm text-amber-700 mb-4">
                Browse available rooms and submit a booking request for Admin approval.
              </p>
              <Link
                to="/student/rooms"
                className="inline-block px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700"
              >
                Browse Available Rooms
              </Link>
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 font-bold text-lg mb-2">
              <IndianRupee className="w-5 h-5 text-rose-600" />
              Pending Rent Dues
            </div>
            <p className="text-3xl font-extrabold text-slate-800 mt-3">₹{unpaidTotal}</p>
            <p className="text-xs text-slate-500 mt-1">
              {unpaidTotal > 0 ? "Please pay before the due date." : "All dues are cleared!"}
            </p>
          </div>
          <Link
            to="/student/rents"
            className="mt-6 block text-center py-2 border border-indigo-600 text-indigo-600 font-medium rounded-lg text-sm hover:bg-indigo-50"
          >
            View Rent History & Receipts
          </Link>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-xl border p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-indigo-600" />
            Recent Notices
          </h3>
          <Link to="/student/notices" className="text-sm text-indigo-600 hover:underline">
            View All
          </Link>
        </div>
        {notices.length === 0 ? (
          <p className="text-sm text-slate-400">No active notices right now.</p>
        ) : (
          <div className="space-y-3">
            {notices.map((n) => (
              <div key={n.id} className="p-3 bg-slate-50 rounded-lg">
                <span className="text-xs font-semibold text-indigo-600">{n.category}</span>
                <h4 className="font-semibold text-sm">{n.title}</h4>
                <p className="text-xs text-slate-600 mt-0.5">{n.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
