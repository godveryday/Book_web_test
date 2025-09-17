import { useState } from "react";
import { db } from "./db";

export default function BookForm({ onAdd }) {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title) return;

        await db.books.add({
            title,
            author,
            status: "reading",
            rating: 0,
            notes: "",
            date: new Date().toISOString(),
        });

        onAdd();
        setTitle("");
        setAuthor("");
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
            <input
                type="text"
                placeholder="책 제목"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="flex-1 border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
                type="text"
                placeholder="저자"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="flex-1 border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
                type="submit"
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
                추가
            </button>
        </form>
    );
}
