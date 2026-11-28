import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../../api/axiosClient";
import DashboardLayout from "../../components/common/DashboardLayout";
import StatusBadge from "../../components/common/StatusBadge";

const BrowseRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [moveInDate, setMoveInDate] = useState(new Date().toISOString().split("T")[0]);
  const [remarks, setRemarks] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axiosClient.get("/rooms").then((res) => setRooms(res.data));
  }, []);

  const handleApply = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post("/bookings", {
        roomId: selectedRoom.id,
        preferredMoveInDate: moveInDate,
        studentRemarks: remarks,
      });
      alert("Booking request submitted!");
      setSelectedRoom(null);
      navigate("/student/bookings");
    } catch (err) {
      alert(err.response?.data?.message || "Could not submit booking request");
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Browse PG Rooms</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {rooms.map((room) => (
          <div key={room.id} className="bg-white rounded-xl border p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold">Room {room.roomNumber}</h3>
                <StatusBadge status={room.status} />
              </div>
              <p className="text-xs text-slate-500 mb-3">
                Floor {room.floor} • {room.roomType}
              </p>
              <p className="text-2xl font-bold text-indigo-600 mb-2">₹{room.monthlyRent}/mo</p>
              <p className="text-sm text-slate-600 mb-2">
                Vacant Beds: <strong>{room.availableBeds}</strong> / {room.totalCapacity}
              </p>
              <p className="text-xs text-slate-500">{room.amenities}</p>
            </div>

            <button
              disabled={room.status !== "AVAILABLE"}
              onClick={() => setSelectedRoom(room)}
              className="mt-4 w-full py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-sm font-medium rounded-lg"
            >
              {room.status === "AVAILABLE" ? "Apply for Room" : "Room Full"}
            </button>
          </div>
        ))}
      </div>

      {selectedRoom && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <form onSubmit={handleApply} className="bg-white rounded-xl p-6 max-w-md w-full space-y-4">
            <h3 className="text-lg font-bold">Apply for Room {selectedRoom.roomNumber}</h3>
            <div>
              <label className="block text-sm font-medium mb-1">Preferred Move-In Date</label>
              <input
                type="date"
                required
                value={moveInDate}
                onChange={(e) => setMoveInDate(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Message to Warden (Optional)</label>
              <textarea
                rows="3"
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setSelectedRoom(null)} className="px-4 py-2 text-sm border rounded-lg">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg">
                Submit Request
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardLayout>
  );
};

export default BrowseRooms;
