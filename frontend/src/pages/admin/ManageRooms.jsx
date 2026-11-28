import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, UserMinus } from "lucide-react";
import axiosClient from "../../api/axiosClient";
import DashboardLayout from "../../components/common/DashboardLayout";
import StatusBadge from "../../components/common/StatusBadge";
import RoomFormModal from "../../components/modals/RoomFormModal";

const ManageRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [message, setMessage] = useState("");

  const fetchRooms = async () => {
    const { data } = await axiosClient.get("/rooms/admin/all");
    setRooms(data);
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleSaveRoom = async (payload) => {
    try {
      if (editingRoom) {
        await axiosClient.put(`/rooms/${editingRoom.id}`, payload);
        setMessage("Room updated successfully");
      } else {
        await axiosClient.post("/rooms", payload);
        setMessage("Room added successfully");
      }
      setModalOpen(false);
      setEditingRoom(null);
      fetchRooms();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save room");
    }
  };

  const handleDeleteRoom = async (id) => {
    if (!window.confirm("Delete this empty room?")) return;
    try {
      await axiosClient.delete(`/rooms/${id}`);
      fetchRooms();
    } catch (err) {
      alert(err.response?.data?.message || "Could not delete room");
    }
  };

  const handleVacateStudent = async (studentId, name) => {
    if (!window.confirm(`Check out ${name} and free up their bed?`)) return;
    try {
      await axiosClient.post(`/users/students/${studentId}/vacate`);
      setMessage(`${name} has been checked out.`);
      fetchRooms();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to vacate student");
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Manage Rooms & Tenants</h1>
          <p className="text-sm text-slate-500">Add rooms, track beds, or check out tenants.</p>
        </div>
        <button
          onClick={() => {
            setEditingRoom(null);
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg"
        >
          <Plus className="w-4 h-4" />
          Add Room
        </button>
      </div>

      {message && (
        <div className="mb-4 p-3 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-sm">
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {rooms.map((room) => (
          <div key={room.id} className="bg-white rounded-xl border p-5 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold">Room {room.roomNumber}</h3>
                  <StatusBadge status={room.status} />
                </div>
                <p className="text-xs text-slate-500">
                  Floor {room.floor} • {room.roomType} • ₹{room.monthlyRent}/mo
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => {
                    setEditingRoom(room);
                    setModalOpen(true);
                  }}
                  className="p-2 text-slate-500 hover:text-indigo-600 rounded-lg hover:bg-slate-100"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteRoom(room.id)}
                  className="p-2 text-slate-500 hover:text-rose-600 rounded-lg hover:bg-slate-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="text-sm text-slate-600 flex justify-between bg-slate-50 px-3 py-2 rounded-lg">
              <span>Occupancy: <strong>{room.occupiedBeds} / {room.totalCapacity}</strong></span>
              <span>Amenities: {room.amenities || "Standard"}</span>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Assigned Tenants
              </h4>
              {room.tenants?.length > 0 ? (
                <ul className="divide-y">
                  {room.tenants.map((t) => (
                    <li key={t.id} className="py-2 flex items-center justify-between text-sm">
                      <div>
                        <p className="font-medium text-slate-800">{t.fullName}</p>
                        <p className="text-xs text-slate-500">{t.phone} • {t.collegeOrCompany}</p>
                      </div>
                      <button
                        onClick={() => handleVacateStudent(t.id, t.fullName)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-md"
                      >
                        <UserMinus className="w-3.5 h-3.5" />
                        Vacate
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-400 italic">No tenants currently assigned.</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <RoomFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSaveRoom}
        initialData={editingRoom}
      />
    </DashboardLayout>
  );
};

export default ManageRooms;
