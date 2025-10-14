"use client";
import { useEffect, useState } from "react";
import { Container, Grid } from "@mui/material";
import BookCard from "@/components/BookCard";
import { books } from "@/data/books";
import Header from "@/components/Header";

export default function Favorites() {
  const [favoriteBooks, setFavoriteBooks] = useState<typeof books>([]);

  // LocalStorageからお気に入り状態を読み込む
  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "{}");
    const favoriteIds = Object.keys(favorites);
    const filteredBooks = books.filter((book) => favoriteIds.includes(book.id));
    setFavoriteBooks(filteredBooks);
  }, []);

  return (
    <>
      <Header />
      <Container sx={{ mt: 4 }}>
        <h2>お気に入り一覧</h2>
        <Grid container spacing={2}>
          {favoriteBooks.length === 0 ? (
            <p>お気に入りはまだありません。</p>
          ) : (
            favoriteBooks.map((book) => (
              <Grid item xs={12} sm={6} md={4} key={book.id}>
                <BookCard {...book} />
              </Grid>
            ))
          )}
        </Grid>
      </Container>
    </>
  );
}
