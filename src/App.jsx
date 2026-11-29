import { books } from "./books.js";
import { getAvailableBooks } from "./utils.js"

export default function App() {
    const availableBooks = getAvailableBooks(books);
  // TODO: импортируй и вызови getAvailableBooks.
  // TODO: покажи число доступных книг и список через map.
  // TODO: передай каждому элементу списка устойчивый key.
  return (
    <main>
      <h1>Книжная полка</h1>
      <p>В исходном каталоге книг: { availableBooks.length}</p>
      <ul>
          { availableBooks.map(book => (
              <li key={book.id}>
                  {book.title} = {book.price} ₸
              </li>
          ))}
      </ul>
    </main>
  );
}
