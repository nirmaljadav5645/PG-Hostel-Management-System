import { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";
import DashboardLayout from "../../components/common/DashboardLayout";

const NoticeBoard = () => {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    axiosClient.get("/notices/active").then((res) => setNotices(res.data));
  }, []);

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">PG Notice Board</h1>
      <div className="space-y-4">
        {notices.map((n) => (
          <div key={n.id} className="bg-white rounded-xl border p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold px-2.5 py-0.5 bg-indigo-50 text-indigo-700 rounded-full">
                {n.category}
              </span>
              <span className="text-xs text-slate-400">
                Posted by {n.postedByName} • {new Date(n.createdAt).toLocaleDateString()}
              </span>
            </div>
            <h3 className="font-bold text-lg text-slate-800">{n.title}</h3>
            <p className="text-sm text-slate-600 mt-1 whitespace-pre-line">{n.content}</p>
          </div>
        ))}
        {notices.length === 0 && (
          <p className="text-slate-400">No announcements posted yet.</p>
        )}
      </div>
    </DashboardLayout>
  );
};

export default NoticeBoard;
