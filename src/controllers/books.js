const Book = require("../models/book");
const User = require("../models/user");

const getBooks = (request, response) => {
  return Book.find({})
    .then((data) => {
      response.status(200).send(data);
    })
    .catch((e) => response.status(500).send(e.message));
};

const getBook = (request, response) => {
  const { book_id } = request.params;
  return Book.findById(book_id)
    .then((book) => {
      if (!book) {
        return response.status(404).send({ message: "Book not found" });
      }
      response.status(200).send(book);
    })
    .catch((e) => response.status(500).send(e.message));
};

const createBook = (request, response) => {
  return Book.create({ ...request.body })
    .then((book) => {
      response.status(201).send(book);
    })
    .catch((e) => response.status(500).send(e.message));
};

const updateBook = (request, response) => {
  const { book_id } = request.params;
  return Book.findByIdAndUpdate(
    book_id,
    { ...request.body },
    { returnDocument: "after" },
  )
    .then((book) => {
      if (!book) {
        return response.status(404).send({ message: "Book not found" });
      }
      response.status(200).send(book);
    })
    .catch((e) => response.status(500).send(e.message));
};

const deleteBook = async (request, response) => {
  try {
    const { book_id } = request.params;
    const book = await Book.findByIdAndDelete(book_id);
    if (!book) {
      return response.status(404).send({ message: "Book not found" });
    }
    await User.updateMany(
      { books: book_id }, // Найти всех пользователей, у которых есть эта книга
      { $pull: { books: book_id } },
    );
    response.status(200).send({
      message: "Book deleted successfully",
    });
  } catch (e) {
    response.status(500).send(e.message);
  }
};

const takeBook = async (request, response) => {
  try {
    const { user_id, book_id } = request.params;

    const user = await User.findById(user_id);
    if (!user) {
      return response.status(404).send({ message: "User not found" });
    }
    const book = await Book.findById(book_id);
    if (!book) {
      return response.status(404).send({ message: "Book not found" });
    }
    if (user.books.includes(book_id)) {
      return response.status(400).send({
        message: "Book already taken by this user",
      });
    }
    const updatedUser = await User.findByIdAndUpdate(
      user_id,
      { $push: { books: book_id } },
      { returnDocument: "after" },
    );

    response.status(200).send({
      message: "Book taken successfully",
      user: updatedUser,
    });
  } catch (error) {
    response.status(500).send(error.message);
  }
};

const returnBook = async (request, response) => {
  try {
    const { user_id, book_id } = request.params;

    const user = await User.findById(user_id);
    if (!user) {
      return response.status(404).send({ message: "User not found" });
    }
    const book = await Book.findById(book_id);
    if (!book) {
      return response.status(404).send({ message: "Book not found" });
    }
    if (!user.books.includes(book_id)) {
      return response.status(400).send({
        message: "Book not found in user's collection",
      });
    }
    const updatedUser = await User.findByIdAndUpdate(
      user_id,
      { $pull: { books: book_id } },
      { returnDocument: "after" },
    );
    response.status(200).send({
      message: "Book returned successfully",
      user: updatedUser,
    });
  } catch (error) {
    response.status(500).send(error.message);
  }
};

const getUsersBooks = (request, response) => {
  const { user_id } = request.params;
  return User.findById(user_id)
    .then((user) => {
      if (!user) {
        return response.status(404).send({ message: "User not found" });
      }
      response.status(200).send({
        message: "Success",
        books: user.books,
      });
    })
    .catch((e) => response.status(500).send(e.message));
};

module.exports = {
  getBooks,
  getBook,
  createBook,
  updateBook,
  deleteBook,
  takeBook,
  returnBook,
  getUsersBooks,
};
