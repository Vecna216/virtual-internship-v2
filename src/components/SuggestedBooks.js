"use client";

import React, { useState, useEffect } from "react";
import Book from "./Book";
import BookSkeleton from "./BookSkeleton";

const SuggestedBooks = () => {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await fetch(
          "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=suggested"
        );
        const data = await res.json();
        setBooks(data.slice(0, 5));
      } catch (error) {
        console.error("Failed to fetch suggested books:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBooks();
  }, []);

  if (isLoading) {
    return (
      <>
        {Array.from({ length: 5 }).map((_, index) => (
          <BookSkeleton key={index} />
        ))}
      </>
    );
  }

  if (books.length === 0) {
    return null;
  }

  return (
    <>
      {books.map((book) => (
        <Book key={book.id} book={book} />
      ))}
    </>
  );
};

export default SuggestedBooks;
