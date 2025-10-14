export interface Book {
  // 型定義
  id: string;
  title: string;
  author: string;
  rating: number;
}
export const books: Book[] = [
  // データ
  {
    id: "0001",
    title: "UXデザインの教科書",
    author: "安藤昌也",
    rating: 3,
  },
  {
    id: "0002",
    title: "UXデザインの法則",
    author: "Jon Yablonski",
    rating: 4,
  },
  {
    id: "0003",
    title: "Good Code, Bad Code",
    author: "Tom Long",
    rating: 4,
  },
];
