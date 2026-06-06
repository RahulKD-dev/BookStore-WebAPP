import Book from "../model/Book.model.js"

const seedData = [
  { name: "Story Book", title: "The Great Gatsby", price: 10.99, category: "Paid", image: "https://w7.pngwing.com/pngs/783/586/png-transparent-magic-spell-book-illustration-the-secret-book-of-shadows-magic-grimoire-magic-book-desktop-wallpaper-magic-picture-book.png" },
  { name: "Magic Book", title: "The Great Gatsby", price: 0, category: "Free", image: "https://thfvnext.bing.com/th/id/OIP.lov_4zxG7vhB_ohcIZU4AQHaLQ?o=7&cb=thfvnextfalconrm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "Fiction Book", title: "The Great Gatsby", price: 0, category: "Free", image: "https://tse2.mm.bing.net/th/id/OIP._Ot9QXnESCkCo3Ir8E4DJgHaLL?cb=thfvnextfalcon&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "Mithical Book", title: "The Great Gatsby", price: 10.99, category: "Paid", image: "https://w7.pngwing.com/pngs/783/586/png-transparent-magic-spell-book-illustration-the-secret-book-of-shadows-magic-grimoire-magic-book-desktop-wallpaper-magic-picture-book.png" },
  { name: "Horror Book", title: "The Great Gatsby", price: 10.99, category: "Paid", image: "https://i.pinimg.com/originals/07/af/94/07af942892c3d989993d99de2e3b3978.jpg" },
  { name: "Funny Book", title: "The Great Gatsby", price: 0, category: "Free", image: "https://thfvnext.bing.com/th/id/OIP.jJygwFFpLav9Idx6ZaaV5wHaLX?o=7&cb=thfvnextfalconrm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "Comic Book", title: "The Great Gatsby", price: 0, category: "Free", image: "https://tse1.mm.bing.net/th/id/OIP.dWYf9rmu7W9hCRL8aroRggHaLR?cb=thfvnextfalcon&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "History Book", title: "The Great Gatsby", price: 10.99, category: "Paid", image: "https://w7.pngwing.com/pngs/783/586/png-transparent-magic-spell-book-illustration-the-secret-book-of-shadows-magic-grimoire-magic-book-desktop-wallpaper-magic-picture-book.png" },
  { name: "Novel Book", title: "The Great Gatsby", price: 10.99, category: "Paid", image: "https://w7.pngwing.com/pngs/783/586/png-transparent-magic-spell-book-illustration-the-secret-book-of-shadows-magic-grimoire-magic-book-desktop-wallpaper-magic-picture-book.png" },
];

export const getBooks = async (req, res) => {
  try {
    const book = await Book.find();
    res.status(200).json(book);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json(error);
  }
};

export const seedBooks = async (req, res) => {
  try {
    await Book.deleteMany();
    await Book.insertMany(seedData);
    res.status(201).json({ message: "Database seeded successfully", count: seedData.length });
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json(error);
  }
};