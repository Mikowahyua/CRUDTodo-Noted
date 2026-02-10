"use client";
import { useState, useEffect } from "react";
import { LogOut } from "lucide-react";

export default function Home() {
  // ===== STATE =====
  const [catatan, setCatatan] = useState([]);
  const [form, setForm] = useState({ judul: "", isi: "" });
  const [editId, setEditId] = useState(null);

  const [todos, setTodos] = useState([]);
  const [todoText, setTodoText] = useState("");

  // ===== FETCH =====
  const fetchCatatan = async () => {
    const res = await fetch("/api/catatan");
    setCatatan(await res.json());
  };

  const fetchTodos = async () => {
    const res = await fetch("/api/todo");
    const data = await res.json();
    setTodos(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    fetchCatatan();
    fetchTodos();
  }, []);

  // ===== CATATAN =====
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch(editId ? `/api/catatan/${editId}` : "/api/catatan", {
      method: editId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({ judul: "", isi: "" });
    setEditId(null);
    fetchCatatan();
  };

  const handleEdit = (item) => {
    setForm({ judul: item.judul, isi: item.isi });
    setEditId(item.id);
  };

  const handleDelete = async (id) => {
    await fetch(`/api/catatan/${id}`, { method: "DELETE" });
    fetchCatatan();
  };

  // ===== TODO =====
 const addTodo = async () => {
  if (!todoText.trim()) return;

  const res = await fetch("/api/todo", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: todoText }),
  });

  const newTodo = await res.json(); // <--- tunggu hasil JSON
  setTodos((prev) => [newTodo, ...prev]); // <--- sekarang pasti ada id
  setTodoText("");
};


  const toggleDone = async (id) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    const res = await fetch("/api/todo", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        text: todo.text,
        status: todo.status === "done" ? "pending" : "done",
      }),
    });

    const updated = await res.json();
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const deleteTodo = async (id) => {
    await fetch(`/api/todo?id=${id}`, { method: "DELETE" });
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  // ===== RENDER =====
  return (
    <div className="min-h-screen bg-[#f9f7f2] flex flex-col md:flex-row">

      {/* SIDEBAR */}
     <aside className="md:w-64 w-full bg-white p-5 shadow md:min-h-screen flex md:flex-col justify-between">

  {/* TOP */}
  <div>
    <h2 className="text-xl font-bold mb-6">NoteFlow</h2>

    <ul className="flex md:flex-col gap-4 text-gray-700 text-sm font-semibold">
      <li className="cursor-pointer">Overview</li>
      <li className="cursor-pointer">Catatan</li>
      <li className="cursor-pointer">Todo</li>
      <li className="cursor-pointer">Statistik</li>
    </ul>
  </div>

  {/* PROFILE */}
  <div className="mt-6 flex flex-col items-start gap-3 border-t pt-4">
    <div className="flex items-center gap-3 w-full">
      <img
        src="https://api.dicebear.com/7.x/avataaars/svg?seed=noted"
        alt="profile"
        className="w-10 h-10 rounded-full bg-gray-200"
      />
      <div className="text-sm">
        <p className="font-semibold">Kelompok3</p>
        <p className="text-gray-500 text-xs">123@mail.com</p>
      </div>
    </div>

    {/* LOGOUT */}
    <a
      href="/"
      className="flex items-center gap-2 text-gray-600 hover:text-red-500 mt-3"
    >
      <LogOut className="w-5 h-5" />
      Logout
    </a>
  </div>
</aside>

      {/* MAIN */}
      <main className="flex-1 p-4 md:p-6 space-y-6">

        {/* HEADER */}
        <div className="bg-white p-4 rounded-xl shadow">
          <h1 className="text-lg md:text-xl font-semibold">
            Dashboard
          </h1>
        </div>

        {/* CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* CATATAN */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#fff6e5] p-5 rounded-xl shadow">
              <h2 className="font-semibold mb-3">Form Catatan</h2>
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  name="judul"
                  value={form.judul}
                  onChange={handleChange}
                  placeholder="Judul"
                  className="w-full border p-2 rounded"
                />
                <textarea
                  name="isi"
                  value={form.isi}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Isi catatan..."
                  className="w-full border p-2 rounded"
                />
                <div className="flex gap-2">
                  <button className="bg-green-200 px-3 py-1 rounded text-xs">
                    {editId ? "Update" : "Simpan"}
                  </button>
                  <button
                    type="button"
                    className="bg-red-200 px-3 py-1 rounded text-xs"
                    onClick={() => {
                      setForm({ judul: "", isi: "" });
                      setEditId(null);
                    }}
                  >
                    Batal
                  </button>
                </div>
              </form>
            </div>

            <div className="bg-[#fff6e5] p-5 rounded-xl shadow">
              <h2 className="font-semibold mb-3">Catatan</h2>
              {catatan.length === 0 ? (
                <p className="text-gray-500">Belum ada catatan</p>
              ) : (
                <ul className="space-y-3">
                  {catatan.map((c) => (
                    <li key={c.id} className="bg-white p-3 rounded flex justify-between">
                      <div>
                        <p className="font-semibold">{c.judul}</p>
                        <p className="text-sm text-gray-600">{c.isi}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(c)} className="bg-yellow-200 px-2 text-xs rounded">
                          Edit
                        </button>
                        <button onClick={() => handleDelete(c.id)} className="bg-red-200 px-2 text-xs rounded">
                          Hapus
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* TODO */}
          <div className="lg:col-span-3">
            <div className="bg-[#fff6e5] p-5 rounded-xl shadow">
              <h2 className="font-semibold mb-3">Todo Hari Ini</h2>

              <div className="flex gap-2 mb-4">
                <input
                  value={todoText}
                  onChange={(e) => setTodoText(e.target.value)}
                  placeholder="Tambah todo..."
                  className="flex-1 border p-2 rounded"
                />
                <button
                  onClick={addTodo}
                  className="bg-blue-200 px-3 rounded text-xs"
                >
                  Tambah
                </button>
              </div>

              {todos.length === 0 ? (
                <p className="text-gray-500">Belum ada todo</p>
              ) : (
                <ul className="space-y-2">
                  {todos.map((t) => (
                    <li key={t.id} className="bg-white p-3 rounded flex justify-between">
                      <span className={t.status === "done" ? "line-through text-gray-400" : ""}>
                        {t.text}
                      </span>
                      <div className="flex gap-2">
                        <button onClick={() => toggleDone(t.id)} className="bg-green-200 px-2 text-xs rounded">
                          {t.status === "done" ? "Batal" : "Selesai"}
                        </button>
                        <button onClick={() => deleteTodo(t.id)} className="bg-red-200 px-2 text-xs rounded">
                          Hapus
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
