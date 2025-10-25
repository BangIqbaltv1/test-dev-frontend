// 9. Fungsi format JSON
export const formatJSON = () => {
  const caseData = {
    "books": [
      {
        "id": 1,
        "title": "JavaScript Basics",
        "author": "John Doe",
        "year": 2020
      },
      {
        "id": 2,
        "title": "React Fundamentals",
        "author": "Jane Smith",
        "year": 2019
      }
    ]
  };

  return {
    data: caseData.books.map(book => ({
      id: book.id,
      judul: book.title,
      penulis: book.author,
      tahun_terbit: book.year
    }))
  };
};