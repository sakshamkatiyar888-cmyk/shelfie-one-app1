import { useState } from "react";
import { useBooks } from "../context/BookContext";

function AddBookForm() {
  const { addBook } = useBooks();

  const [form, setForm] = useState({
    title: "",
    author: "",
    status: "unread",
    rating: 1,
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.name === "rating"
          ? Number(e.target.value)
          : e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.author.trim()) {
      alert("Please fill all fields.");
      return;
    }

    addBook({
      title: form.title.trim(),
      author: form.author.trim(),
      status: form.status,
      rating: form.rating,
      cover: "",
    });

    setForm({
      title: "",
      author: "",
      status: "unread",
      rating: 1,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-800 p-6 rounded-xl mt-8 shadow-lg"
    >
      <h2 className="text-2xl font-bold text-white mb-6">
        ➕ Add Book Manually
      </h2>

      <div className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={form.title}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-slate-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={form.author}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-slate-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-slate-700 text-white"
        >
          <option value="unread">Unread</option>
          <option value="reading">Reading</option>
          <option value="finished">Finished</option>
        </select>

        <input
          type="number"
          name="rating"
          min="1"
          max="5"
          value={form.rating}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-slate-700 text-white"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg text-white font-semibold transition"
        >
          ➕ Add Book
        </button>
      </div>
    </form>
  );
}

export default AddBookForm;