import { Router } from "express";

const router = Router();

interface Produto {
  id: number;
  nome: string;
  preco: number;
}

const produtos: Produto[] = [
  { id: 1, nome: "Mouse", preco: 50 },
  { id: 2, nome: "Teclado", preco: 100 },
];

router.get("/", (_req, res) => {
  res.json({ produtos });
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const produto = produtos.find((item) => item.id === id);

  if (!produto) {
    res.status(404).json({ mensagem: "Produto não encontrado" });
    return;
  }

  res.json(produto);
});

router.post("/", (req, res) => {
  const { nome, preco } = req.body;

  if (typeof nome !== "string" || nome.trim() === "" || typeof preco !== "number") {
    res.status(400).json({
      mensagem: "Informe nome e preço válidos",
    });
    return;
  }

  const novoProduto: Produto = {
    id: produtos.length > 0 ? Math.max(...produtos.map((item) => item.id)) + 1 : 1,
    nome: nome.trim(),
    preco,
  };

  produtos.push(novoProduto);
  res.status(201).json(novoProduto);
});

router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const produto = produtos.find((item) => item.id === id);

  if (!produto) {
    res.status(404).json({ mensagem: "Produto não encontrado" });
    return;
  }

  const { nome, preco } = req.body;

  if (typeof nome !== "string" || nome.trim() === "" || typeof preco !== "number") {
    res.status(400).json({
      mensagem: "Informe nome e preço válidos",
    });
    return;
  }

  produto.nome = nome.trim();
  produto.preco = preco;

  res.json(produto);
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = produtos.findIndex((item) => item.id === id);

  if (indice === -1) {
    res.status(404).json({ mensagem: "Produto não encontrado" });
    return;
  }

  produtos.splice(indice, 1);
  res.status(204).send();
});

export default router;
