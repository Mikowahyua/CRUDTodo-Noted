"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Typewriter } from "react-simple-typewriter";
import Link from "next/link";
export default function Home() {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);

  const [todos, setTodos] = useState([
    { text: "Menyelesaikan tugas HTML", done: false },
    { text: "Desain tampilan catatan", done: false },
  ]);

  const [catatan, setCatatan] = useState([]);

  const toggleDone = (index) => {
    setTodos(
      todos.map((todo, i) =>
        i === index ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const editTodo = (index) => {
    const text = prompt("Edit todo:", todos[index].text);
    if (text) {
      const newTodos = [...todos];
      newTodos[index].text = text;
      setTodos(newTodos);
    }
  };

  useEffect(() => {
    fetch("/api/catatan")
      .then((res) => res.json())
      .then((data) => setCatatan(data))
      .catch(console.log);
  }, []);

  return (
    <main className="bg-[#f9f7f2] min-h-screen text-[#1e1e1e] font-sans">
      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-5 md:px-16 py-5">
        <div className="font-bold text-lg">NoteFlow</div>

        <div className="flex gap-2">
         <Link href="/login" className="font-semibold text-black">
          <button className="border border-black px-3 py-2 rounded-lg text-sm md:text-base">
            Login
          </button>
          </Link>
          <Link href="/register" className="font-semibold text-black">
          <button className="bg-black text-white px-3 py-2 rounded-lg text-sm md:text-base">
            Register
          </button>
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="text-center py-16 md:py-20 px-5">
        <h1 className="text-3xl md:text-5xl font-semibold">
          <Typewriter
            words={["Catatan yang Rapi,"]}
            loop={0}
            cursor
            cursorStyle="|"
            typeSpeed={80}
            delaySpeed={2500}
          />
          <br />
          <Typewriter
            words={["Tugas yang Terselesaikan"]}
            loop={0}
            typeSpeed={90}
            delaySpeed={3000}
          />
        </h1>

        <p className="mt-4 text-gray-600 text-sm md:text-base">
          Catatan dan daftar tugas sederhana untuk membuat harimu lebih produktif.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={() => router.push("/register")}
            className="bg-black text-white px-5 py-2 rounded-lg"
          >
            Buat Catatan
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="border border-black px-5 py-2 rounded-lg"
          >
            Pelajari Lebih Lanjut
          </button>
        </div>
      </section>

      {/* DASHBOARD */}
      <section className="flex flex-col lg:flex-row m-3 md:m-6 lg:m-10 border rounded-2xl bg-white overflow-hidden">
        {/* SIDEBAR */}
        <aside className="hidden lg:block w-56 p-5 border-r">
          <h3 className="font-semibold">Menu</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>Overview</li>
            <li>Catatan</li>
            <li>Todo</li>
            <li>Statistik</li>
          </ul>
        </aside>

        {/* CONTENT */}
        <div className="flex-1 p-5 md:p-8">
          <h3 className="text-lg font-semibold">Halo!</h3>

          {/* TODO CARD */}
          <div className="bg-[#fff6e5] p-4 md:p-5 rounded-xl mt-5">
            <h4 className="font-semibold">Todo Hari Ini</h4>

            <ul className="mt-4 space-y-3">
              {todos.map((todo, i) => (
                <li
                  key={i}
                  className={`bg-white px-3 py-2 rounded-lg flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 ${
                    todo.done ? "line-through text-gray-400" : ""
                  }`}
                >
                  <span>{todo.text}</span>

                  <div className="flex gap-2 text-xs">
                    <button
                      onClick={() => toggleDone(i)}
                      className="bg-green-200 px-3 py-1 rounded-md"
                    >
                      Selesai
                    </button>
                    <button
                      onClick={() => editTodo(i)}
                      className="bg-yellow-200 px-3 py-1 rounded-md"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteTodo(i)}
                      className="bg-red-200 px-3 py-1 rounded-md"
                    >
                      Hapus
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* CATATAN CARD */}
          <div className="bg-[#fff6e5] p-4 md:p-5 rounded-xl mt-5">
            <h4 className="font-semibold">Catatan Cepat</h4>

            {catatan.length === 0 ? (
              <p className="text-sm text-gray-500 mt-2">
                Belum ada catatan
              </p>
            ) : (
              <ul className="mt-3 list-disc ml-5 text-sm">
                {catatan.map((item, i) => (
                  <li key={i}>{item.text}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* MODAL */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/40 flex justify-center items-center px-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-[#fffef9] p-6 rounded-2xl w-full max-w-sm text-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-semibold">Perlu Masuk</h3>
            <p className="text-sm text-gray-600 mt-2 mb-5">
              Untuk menggunakan fitur ini, silakan masuk terlebih dahulu.
            </p>

            <button
              onClick={() => router.push("/register")}
              className="w-full bg-black text-white px-4 py-2 rounded-lg"
            >
              Masuk
            </button>

            <span
              onClick={() => setShowModal(false)}
              className="absolute top-2 right-3 cursor-pointer text-lg"
            >
              ✕
            </span>
          </div>
        </div>
      )}
    </main>
  );
}
