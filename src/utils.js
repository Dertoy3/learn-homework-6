export function getAvailableBooks(books) {
  return books.filter((book) => book.inStock === true);
}

export function getBookTitles(books) {
  // TODO: верни новый массив названий через map.
  // Работай с параметром books, не с импортированными данными.
   return books.map((book) => book.title);
}
