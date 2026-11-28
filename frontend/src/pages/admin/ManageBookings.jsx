import { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";
import DashboardLayout from "../../components/common/DashboardLayout";
import StatusBadge from "../../components/common/StatusBadge";

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("");

  const fetchBookings = async (statusFilter = filter) => {
    const query = statusFilter ? `?status=${statusFilter}` : "";
    const { data } = await axiosClient.get(`/bookings${query}`);
    setBookings(data);
  };

  useEffect(() => {
    fetchBookings();
  }, [filter]);

  const handleDecision = async (id, action) => {
    const adminRemarks = window.prompt(`Optional remark for ${action}:`, "") || "";
    try {
      await axiosClient.put(`/bookings/${id}/${action}`, { adminRemarks });
      fetchBookings();
    } catch (err) {
      alert(err.response?.data?.message || `Failed to ${action} booking`);
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Booking Requests</h1>
          <p className="text-sm text-slate-500">Approve or reject room applications from students.</p>
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm bg-white"
        >
          <option value="">All Requests</option>
          <option value="PENDING">Pending Only</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
          <option value="VACATED">Vacated</option>
        </select>
      </div>

      <div className="bg-white rounded-xl border overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 border-b text-slate-600">
            <tr>
              <th className="p-3">Student</th>
              <th className="p-3">Requested Room</th>
              <th className="p-3">Move-In Date</th>
              <th className="p-3">Remarks</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {bookings.map((b) => (
              <tr key={b.id} className="hover:bg-slate-50">
                <td className="p-3">
                  <div className="font-semibold">{b.studentName}</div>
                  <div className="text-xs text-slate-500">{b.studentEmail} • {b.studentPhone}</div>
                </td>
                <td className="p-3">
                  Room {b.roomNumber} ({b.roomType})
                  <div className="text-xs text-slate-500">₹{b.monthlyRent}/mo</div>
                </td>
                <td className="p-3">{b.preferredMoveInDate}</td>
                <td className="p-3 text-xs text-slate-600">{b.studentRemarks || "—"}</td>
                <td className="p-3">
                  <StatusBadge status={b.status} />
                </td>
                <td className="p-3 text-right space-x-2">
                  {b.status === "PENDING" ? (
                    <>
                      <button
                        onClick={() => handleDecision(b.id, "approve")}
                        className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md text-xs font-medium"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleDecision(b.id, "reject")}
                        className="px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-md text-xs font-medium"
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    <span className="text-xs text-slate-400">Processed</span>
                  )}
                </td>
              </tr>
            ))}
            {bookings.length === 0 && (
              <tr>
                <td colSpan="6" className="p-6 text-center text-slate-400">
                  No booking requests found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default ManageBookings;
