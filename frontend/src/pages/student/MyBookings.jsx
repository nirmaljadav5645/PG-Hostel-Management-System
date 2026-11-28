import { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";
import DashboardLayout from "../../components/common/DashboardLayout";
import StatusBadge from "../../components/common/StatusBadge";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axiosClient.get("/bookings/my").then((res) => setBookings(res.data));
  }, []);

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">My Room Applications</h1>

      <div className="bg-white rounded-xl border overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 border-b text-slate-600">
            <tr>
              <th className="p-3">Room</th>
              <th className="p-3">Rent</th>
              <th className="p-3">Move-In Date</th>
              <th className="p-3">Status</th>
              <th className="p-3">Admin Remarks</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {bookings.map((b) => (
              <tr key={b.id}>
                <td className="p-3 font-semibold">Room {b.roomNumber} ({b.roomType})</td>
                <td className="p-3">₹{b.monthlyRent}</td>
                <td className="p-3">{b.preferredMoveInDate}</td>
                <td className="p-3"><StatusBadge status={b.status} /></td>
                <td className="p-3 text-slate-600">{b.adminRemarks || "—"}</td>
              </tr>
            ))}
            {bookings.length === 0 && (
              <tr>
                <td colSpan="5" className="p-6 text-center text-slate-400">
                  You haven't applied for any room yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default MyBookings;
