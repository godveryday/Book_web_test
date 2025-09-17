import { useState } from "react";
import BookForm from "./BookForm";
import BookList from "./BookList";

function App() {
    const [refresh, setRefresh] = useState(false);

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="max-w-lg w-full bg-white rounded-xl shadow-lg p-6">
                <h1 className="text-3xl font-extrabold text-center mb-6 text-blue-600">
                    📖 독서 기록 앱
                </h1>
                <BookForm onAdd={() => setRefresh(!refresh)} />
                <BookList key={refresh} />
            </div>
        </div>
    );
}

export default App;
