import type { Request, Response } from "express";
import express from "express"

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "API Node + TypeScript rodando no Docker",
    timestamp: new Date()
  });
});

app.get("/health", (req: Request, res: Response) => {
  res.send("OK");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
