import { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";
import DashboardLayout from "../../components/common/DashboardLayout";
import StatusBadge from "../../components/common/StatusBadge";

const ManageRents = () => {
  const now = new Date();
  const [payments, setPayments] = useState([]);
  const [genForm, setGenForm] = useState({
    billingMonth: now.getMonth() + 1,
    billingYear: now.getFullYear(),
    extraCharges: 0,
    dueDate: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-10`,
  });
  const [payingItem, setPayingItem] = useState(null);
  const [payForm, setPayForm] = useState({ paymentMode: "UPI", transactionReference: "" });

  const fetchPayments = async () => {
    const { data } = await axiosClient.get("/rents");
    setPayments(data);
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const handleGenerate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axiosClient.post("/rents/generate", {
        ...genForm,
        billingMonth: Number(genForm.billingMonth),
        billingYear: Number(genForm.billingYear),
        extraCharges: Number(genForm.extraCharges),
      });
      alert(`Generated ${data.length} rent record(s).`);
      fetchPayments();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to generate rent");
    }
  };

  const handleMarkPaid = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.put(`/rents/${payingItem.id}/pay`, payForm);
      setPayingItem(null);
      setPayForm({ paymentMode: "UPI", transactionReference: "" });
      fetchPayments();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update payment");
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Rent & Payment Management</h1>

      <form
        onSubmit={handleGenerate}
        className="bg-white rounded-xl border p-5 mb-6 grid grid-cols-1 sm:grid-cols-5 gap-4 items-end"
      >
        <div>
          <label className="block text-xs font-medium mb-1">Month (1-12)</label>
          <input
            type="number"
            min="1"
            max="12"
            required
            value={genForm.billingMonth}
            onChange={(e) => setGenForm({ ...genForm, billingMonth: e.target.value })}
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Year</label>
          <input
            type="number"
            required
            value={genForm.billingYear}
            onChange={(e) => setGenForm({ ...genForm, billingYear: e.target.value })}
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Mess / Elec Charges (₹)</label>
          <input
            type="number"
            min="0"
            required
            value={genForm.extraCharges}
            onChange={(e) => setGenForm({ ...genForm, extraCharges: e.target.value })}
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Due Date</label>
          <input
            type="date"
            required
            value={genForm.dueDate}
            onChange={(e) => setGenForm({ ...genForm, dueDate: e.target.value })}
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg"
        >
          Generate Monthly Rent
        </button>
      </form>

      <div className="bg-white rounded-xl border overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 border-b text-slate-600">
            <tr>
              <th className="p-3">Student</th>
              <th className="p-3">Room</th>
              <th className="p-3">Period</th>
              <th className="p-3">Total (Base + Extra)</th>
              <th className="p-3">Due Date</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {payments.map((p) => (
              <tr key={p.id}>
                <td className="p-3 font-medium">{p.studentName}</td>
                <td className="p-3">Room {p.roomNumber}</td>
                <td className="p-3">{p.billingMonth}/{p.billingYear}</td>
                <td className="p-3">
                  <strong>₹{p.totalAmount}</strong>{" "}
                  <span className="text-xs text-slate-400">
                    (₹{p.baseRent} + ₹{p.extraCharges})
                  </span>
                </td>
                <td className="p-3">{p.dueDate}</td>
                <td className="p-3"><StatusBadge status={p.status} /></td>
                <td className="p-3 text-right">
                  {p.status === "UNPAID" ? (
                    <button
                      onClick={() => setPayingItem(p)}
                      className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md text-xs font-medium"
                    >
                      Mark Paid
                    </button>
                  ) : (
                    <span className="text-xs text-slate-500">
                      {p.paymentMode} • {p.receiptNumber}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {payingItem && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <form onSubmit={handleMarkPaid} className="bg-white rounded-xl p-6 max-w-sm w-full space-y-4">
            <h3 className="text-lg font-bold">Record Payment — {payingItem.studentName}</h3>
            <p className="text-sm text-slate-500">Amount Due: <strong>₹{payingItem.totalAmount}</strong></p>

            <div>
              <label className="block text-sm font-medium mb-1">Payment Mode</label>
              <select
                value={payForm.paymentMode}
                onChange={(e) => setPayForm({ ...payForm, paymentMode: e.target.value })}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              >
                <option value="UPI">UPI</option>
                <option value="CASH">Cash</option>
                <option value="BANK_TRANSFER">Bank Transfer</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Transaction Ref (Optional)</label>
              <input
                type="text"
                value={payForm.transactionReference}
                onChange={(e) => setPayForm({ ...payForm, transactionReference: e.target.value })}
                placeholder="e.g. UPI-41239876"
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setPayingItem(null)} className="px-4 py-2 text-sm border rounded-lg">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 text-sm bg-emerald-600 text-white rounded-lg">
                Confirm Paid
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardLayout>
  );
};

export default ManageRents;
