"use client";

import { useState } from "react";
import { Container, Grid, Typography, Switch } from "@mui/material";
import BookCard from "@/components/BookCard";
import Header from "@/components/Header";
import { books } from "@/data/books";

export default function HomePage() {
  const [sorted, setSorted] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSorted(event.target.checked);
  };

  const SortedBooks = books.sort((a, b) => {
    if (sorted) return b.rating - a.rating;
    return a.title.localeCompare(b.title);
  });

  return (
    <>
      <Header />
      <Container sx={{ mt: 4 }}>
        <Typography>評価順</Typography>
        <Switch
          checked={sorted}
          onChange={handleChange}
          slotProps={{ input: { "aria-label": "評価順で表示" } }}
        />

        <Grid container spacing={2}>
          {SortedBooks.map((book) => (
            <Grid item xs={12} sm={6} md={4} key={book.id}>
              <BookCard {...book} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}
