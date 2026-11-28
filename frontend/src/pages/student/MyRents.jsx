import { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";
import DashboardLayout from "../../components/common/DashboardLayout";
import StatusBadge from "../../components/common/StatusBadge";
import ReceiptModal from "../../components/modals/ReceiptModal";

const MyRents = () => {
  const [payments, setPayments] = useState([]);
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    axiosClient.get("/rents/my").then((res) => setPayments(res.data));
  }, []);

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">My Rent & Payment History</h1>

      <div className="bg-white rounded-xl border overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 border-b text-slate-600">
            <tr>
              <th className="p-3">Month / Year</th>
              <th className="p-3">Room</th>
              <th className="p-3">Base Rent</th>
              <th className="p-3">Extra Charges</th>
              <th className="p-3">Total</th>
              <th className="p-3">Due Date</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Receipt</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {payments.map((p) => (
              <tr key={p.id}>
                <td className="p-3 font-medium">{p.billingMonth}/{p.billingYear}</td>
                <td className="p-3">Room {p.roomNumber}</td>
                <td className="p-3">₹{p.baseRent}</td>
                <td className="p-3">₹{p.extraCharges}</td>
                <td className="p-3 font-bold">₹{p.totalAmount}</td>
                <td className="p-3">{p.dueDate}</td>
                <td className="p-3"><StatusBadge status={p.status} /></td>
                <td className="p-3 text-right">
                  {p.status === "PAID" ? (
                    <button
                      onClick={() => setReceipt(p)}
                      className="px-3 py-1 text-xs font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-md"
                    >
                      View Receipt
                    </button>
                  ) : (
                    <span className="text-xs text-slate-400">Pending</span>
                  )}
                </td>
              </tr>
            ))}
            {payments.length === 0 && (
              <tr>
                <td colSpan="8" className="p-6 text-center text-slate-400">
                  No rent bills generated yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <ReceiptModal payment={receipt} onClose={() => setReceipt(null)} />
    </DashboardLayout>
  );
};

export default MyRents;
