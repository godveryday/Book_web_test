import { useEffect, useState } from "react";
import { db } from "./db";

export default function BookList() {
    const [books, setBooks] = useState([]);

    const loadBooks = async () => {
        const allBooks = await db.books.toArray();
        setBooks(allBooks);
    };

    const handleDelete = async (id) => {
        await db.books.delete(id);
        loadBooks();
    };

    useEffect(() => {
        loadBooks();
    }, []);

    return (
        <div>
            <h2 className="text-xl font-bold mb-3">📚 내 서재</h2>
            <ul className="space-y-2">
                {books.map((book) => (
                    <li
                        key={book.id}
                        className="flex justify-between items-center bg-white shadow-md rounded-lg p-3"
                    >
                        <div>
                            <p className="font-semibold">{book.title}</p>
                            <p className="text-sm text-gray-500">{book.author}</p>
                        </div>
                        <button
                            onClick={() => handleDelete(book.id)}
                            className="text-red-500 hover:text-red-700"
                        >
                            삭제
                        </button>
                    </li>
                ))}
                {books.length === 0 && (
                    <p className="text-gray-500 text-sm">아직 기록된 책이 없습니다!</p>
                )}
            </ul>
        </div>
    );
}
