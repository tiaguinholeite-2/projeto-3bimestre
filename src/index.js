import express from "express";
import dotenv from "dotenv";
import routes from "./router.js";


dotenv.config();
const app = express();
app.use(express.json());

app.use('/api', routes);


app.get("/status", (req, res) => {
  res.json({ message: "API Online" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});