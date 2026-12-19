// =====================================================
// data.js - All the book records are stored here.
// Every page includes this file, so every page can
// use the "books" list.
//
// Each book is an object with 8 fields:
// id, title, author, publisher, year, category,
// language, description
// =====================================================

var books = [
  {
    id: "BK001",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    publisher: "T. Egerton",
    year: 1813,
    category: "Fiction",
    language: "English",
    description: "A classic novel about Elizabeth Bennet and Mr. Darcy, about love, pride and social class in old England."
  },
  {
    id: "BK002",
    title: "Emma",
    author: "Jane Austen",
    publisher: "John Murray",
    year: 1815,
    category: "Fiction",
    language: "English",
    description: "A funny story about a young woman who loves matchmaking for her friends."
  },
  {
    id: "BK003",
    title: "On the Origin of Species",
    author: "Charles Darwin",
    publisher: "John Murray",
    year: 1859,
    category: "Science",
    language: "English",
    description: "Darwin's famous book that explains the theory of evolution by natural selection."
  },
  {
    id: "BK004",
    title: "Alice's Adventures in Wonderland",
    author: "Lewis Carroll",
    publisher: "Macmillan",
    year: 1865,
    category: "Fiction",
    language: "English",
    description: "A young girl falls down a rabbit hole into a strange world full of unusual characters."
  },
  {
    id: "BK005",
    title: "Through the Looking-Glass",
    author: "Lewis Carroll",
    publisher: "Macmillan",
    year: 1871,
    category: "Fiction",
    language: "English",
    description: "The sequel to Alice in Wonderland. Alice steps through a mirror into a world based on chess."
  },
  {
    id: "BK006",
    title: "The Adventures of Sherlock Holmes",
    author: "Arthur Conan Doyle",
    publisher: "George Newnes",
    year: 1892,
    category: "Mystery",
    language: "English",
    description: "Twelve detective stories about Sherlock Holmes and his friend Dr. Watson."
  },
  {
    id: "BK007",
    title: "The Hound of the Baskervilles",
    author: "Arthur Conan Doyle",
    publisher: "George Newnes",
    year: 1902,
    category: "Mystery",
    language: "English",
    description: "Sherlock Holmes investigates the legend of a ghostly hound that haunts a family."
  },
  {
    id: "BK008",
    title: "Godaan",
    author: "Premchand",
    publisher: "Saraswati Press",
    year: 1936,
    category: "Fiction",
    language: "Hindi",
    description: "A Hindi novel about Hori, a poor farmer, and life in rural India."
  },
  {
    id: "BK009",
    title: "The Discovery of India",
    author: "Jawaharlal Nehru",
    publisher: "The Signet Press",
    year: 1946,
    category: "History",
    language: "English",
    description: "Written in prison, this book describes India's history, culture and ideas."
  },
  {
    id: "BK010",
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    publisher: "Bantam Books",
    year: 1988,
    category: "Science",
    language: "English",
    description: "A popular science book that explains the universe, black holes and time in simple words."
  },
  {
    id: "BK011",
    title: "Wings of Fire",
    author: "A. P. J. Abdul Kalam",
    publisher: "Universities Press",
    year: 1999,
    category: "Biography",
    language: "English",
    description: "The life story of Dr. Kalam, from his childhood in Rameswaram to India's missile programme."
  },
  {
    id: "BK012",
    title: "Power of Subconscious Mind",
    author: "Dale Carnegie",
    publisher: "Penguin",
    year: 2010,
    category: "Self-help",
    language: "English",
    description: "A self-help book that explains how to unlock the hidden potential of the mind."
  }
];

// =====================================================
// Validation: checks every record against the rules
// on structure.html. Returns a list of problems
// (an empty list means all records are valid).
// =====================================================
var allowedCategories = ["Fiction", "Mystery", "Science", "History", "Biography", "Self-help"];

function validateBooks() {
  var problems = [];
  var seen = {};
  var fields = ["id", "title", "author", "publisher", "year", "category", "language", "description"];
  var thisYear = new Date().getFullYear();

  for (var i = 0; i < books.length; i++) {
    var b = books[i];
    var name = b.id || ("record " + (i + 1));

    for (var f = 0; f < fields.length; f++) {
      if (b[fields[f]] === undefined || b[fields[f]] === "") {
        problems.push(name + ": field '" + fields[f] + "' is missing or empty");
      }
    }
    if (seen[b.id]) { problems.push(name + ": duplicate id"); }
    seen[b.id] = true;
    if (!/^BK\d{3}$/.test(b.id || "")) { problems.push(name + ": id must look like BK001"); }
    if (typeof b.year !== "number" || b.year < 1000 || b.year > thisYear) {
      problems.push(name + ": year must be a number from 1000 to " + thisYear);
    }
    if (allowedCategories.indexOf(b.category) === -1) {
      problems.push(name + ": category '" + b.category + "' is not allowed");
    }
  }
  return problems;
}
