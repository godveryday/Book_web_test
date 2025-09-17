import Dexie from "dexie";

export const db = new Dexie("BookshelfDB");
db.version(1).stores({
    books: "++id, title, author, status, rating, notes, date",
});
