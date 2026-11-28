import { Printer, X } from "lucide-react";

const MONTHS = [
  "", "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const ReceiptModal = ({ payment, onClose }) => {
  if (!payment) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
        <div className="flex items-center justify-between border-b pb-3 mb-4">
          <div>
            <h3 className="text-lg font-bold text-indigo-700">StayEase PG — Rent Receipt</h3>
            <p className="text-xs text-slate-500">Receipt No: {payment.receiptNumber}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 no-print">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2.5 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-500">Tenant Name</span>
            <span className="font-semibold">{payment.studentName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Room Number</span>
            <span className="font-semibold">Room {payment.roomNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Billing Period</span>
            <span className="font-semibold">
              {MONTHS[payment.billingMonth]} {payment.billingYear}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Payment Date</span>
            <span className="font-semibold">{payment.paymentDate}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Payment Mode</span>
            <span className="font-semibold">{payment.paymentMode}</span>
          </div>
          {payment.transactionReference && (
            <div className="flex justify-between">
              <span className="text-slate-500">Txn Reference</span>
              <span className="font-mono text-xs">{payment.transactionReference}</span>
            </div>
          )}

          <hr className="my-3" />

          <div className="flex justify-between">
            <span className="text-slate-500">Base Rent</span>
            <span>₹{payment.baseRent}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Electricity / Mess Charges</span>
            <span>₹{payment.extraCharges}</span>
          </div>
          <div className="flex justify-between text-base font-bold pt-2 border-t">
            <span>Total Paid</span>
            <span className="text-emerald-600">₹{payment.totalAmount}</span>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2 no-print">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg"
          >
            <Printer className="w-4 h-4" />
            Print / Save PDF
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-lg border hover:bg-slate-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;
