import express from "express";
import helmet from "helmet";
import path from "node:path";
import { fileURLToPath } from "node:url";
import indexRouter from "./routes/index.js";
import alunosRouter from "./routes/alunos.js";
import pingRouter from "./routes/ping.js";
import produtosRouter from "./routes/produtos.js";
import voosRouter from "./routes/voos.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = express();

server.use(helmet());
server.use(express.json());
server.use(express.urlencoded({ extended: true }));
server.use(express.static(path.join(__dirname, "../public")));

server.use("/", indexRouter);
server.use("/alunos", alunosRouter);
server.use("/ping", pingRouter);
server.use("/produtos", produtosRouter);
server.use("/voos", voosRouter);

server.listen(3000, () => {
  console.log("Servidor funcionando em http://localhost:3000");
});
