"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  Container,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import Header from "@/components/Header";

// Zodスキーマ定義
const schema = z.object({
  title: z
    .string()
    .min(1, "書籍タイトルは必須です")
    .max(50, "最大50文字までです"),
  author: z.string().min(1, "著者名は必須です").max(30, "最大30文字までです"),
  rating: z
    .number()
    .min(1, "評価は1以上で選択してください")
    .max(5, "評価は5以下で選択してください"),
});

type FormData = z.infer<typeof schema>;

export default function BookForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    console.log("送信データ:", data);
    // ここでAPI送信
    router.push("/");
  };

  return (
    <>
      <Header />
      <Container sx={{ mt: 4 }}>
        <Box sx={{ maxWidth: 400, mx: "auto", mt: 4 }}>
          <Typography variant="h6" gutterBottom>
            書籍追加フォーム
          </Typography>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <TextField
              label="書籍タイトル"
              fullWidth
              margin="normal"
              {...register("title")}
              error={!!errors.title}
              helperText={errors.title?.message}
            />

            <TextField
              label="著者名"
              fullWidth
              margin="normal"
              {...register("author")}
              error={!!errors.author}
              helperText={errors.author?.message}
            />

            <TextField
              label="評価"
              select
              fullWidth
              margin="normal"
              defaultValue=""
              {...register("rating", { valueAsNumber: true })}
              error={!!errors.rating}
              helperText={errors.rating?.message}
            >
              {[1, 2, 3, 4, 5].map((value) => (
                <MenuItem key={value} value={value}>
                  {value}
                </MenuItem>
              ))}
            </TextField>

            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 2 }}
            >
              追加する
            </Button>
          </form>
        </Box>
      </Container>
    </>
  );
}
