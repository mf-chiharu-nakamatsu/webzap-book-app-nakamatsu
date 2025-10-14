"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  IconButton,
  Rating,
  Typography,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

interface Props {
  id: string;
  title: string;
  author: string;
  rating: number;
}

export default function BookCard({ id, title, author, rating }: Props) {
  // お気に入りのState
  const [isFavoriteState, setIsFavoriteState] = useState(false);

  // LocalStorageからお気に入り状態を読み込む
  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "{}");
    setIsFavoriteState(!!favorites[id]);
  }, [id]);

  // お気に入り状態の切り替え
  const handleFavoriteToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    const favorites = JSON.parse(localStorage.getItem("favorites") || "{}");
    if (isFavoriteState) {
      delete favorites[id];
    } else {
      favorites[id] = true;
    }
    localStorage.setItem("favorites", JSON.stringify(favorites));
    setIsFavoriteState(!isFavoriteState);
    console.log(favorites);
  };

  return (
    <Card sx={{ maxWidth: 320 }}>
      <CardHeader title={title} />

      <CardContent>
        <Typography variant="body2" color="text.secondary">
          {author}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
          <Rating value={rating} readOnly size="small" />
        </Box>
      </CardContent>
      <CardActions disableSpacing>
        <IconButton
          aria-label="お気に入り"
          onClick={handleFavoriteToggle}
          color={isFavoriteState ? "error" : "default"}
        >
          {isFavoriteState ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </IconButton>
      </CardActions>
    </Card>
  );
}
