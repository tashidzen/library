const router = require("express").Router();

const {
  getBooks,
  getBook,
  createBook,
  updateBook,
  deleteBook,
  takeBook,
  returnBook,
  getUsersBooks,
} = require("../controllers/books");

router.get("/books", getBooks);
router.get("/books/:book_id", getBook);
router.post("/books", createBook);
router.patch("/books/:book_id", updateBook);
router.delete("/books/:book_id", deleteBook);
router.post("/users/:user_id/books/:book_id", takeBook);
router.delete("/users/:user_id/books/:book_id", returnBook);
router.get("/users/:user_id/books", getUsersBooks);

module.exports = router;
