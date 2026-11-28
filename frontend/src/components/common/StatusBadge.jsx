const COLOR_MAP = {
  AVAILABLE: "bg-emerald-100 text-emerald-700",
  APPROVED: "bg-emerald-100 text-emerald-700",
  PAID: "bg-emerald-100 text-emerald-700",
  RESOLVED: "bg-emerald-100 text-emerald-700",
  FULL: "bg-rose-100 text-rose-700",
  REJECTED: "bg-rose-100 text-rose-700",
  UNPAID: "bg-rose-100 text-rose-700",
  OPEN: "bg-rose-100 text-rose-700",
  PENDING: "bg-amber-100 text-amber-700",
  IN_PROGRESS: "bg-amber-100 text-amber-700",
  VACATED: "bg-slate-200 text-slate-700",
};

const StatusBadge = ({ status }) => {
  const classes = COLOR_MAP[status] || "bg-slate-100 text-slate-700";
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${classes}`}>
      {status?.replace("_", " ")}
    </span>
  );
};

export default StatusBadge;
