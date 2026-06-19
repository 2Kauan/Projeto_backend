import { Router } from "express";

const router = Router();

interface Aluno {
  id: number;
  nome: string;
  curso: string;
}

const alunos: Aluno[] = [
  { id: 1, nome: "Kauan", curso: "Informática" },
];

router.get("/", (_req, res) => {
  res.json({ alunos });
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find((item) => item.id === id);

  if (!aluno) {
    res.status(404).json({ mensagem: "Aluno não encontrado" });
    return;
  }

  res.json(aluno);
});

router.post("/", (req, res) => {
  const { nome, curso } = req.body;

  if (typeof nome !== "string" || nome.trim() === "" || typeof curso !== "string" || curso.trim() === "") {
    res.status(400).json({
      mensagem: "Informe nome e curso válidos",
    });
    return;
  }

  const novoAluno: Aluno = {
    id: alunos.length > 0 ? Math.max(...alunos.map((item) => item.id)) + 1 : 1,
    nome: nome.trim(),
    curso: curso.trim(),
  };

  alunos.push(novoAluno);
  res.status(201).json(novoAluno);
});

router.put("/", (req, res) => {
  const { id, nome, curso } = req.body;
  const aluno = alunos.find((item) => item.id === Number(id));

  if (!aluno) {
    res.status(404).json({ mensagem: "Aluno não encontrado" });
    return;
  }

  if (typeof nome !== "string" || nome.trim() === "" || typeof curso !== "string" || curso.trim() === "") {
    res.status(400).json({
      mensagem: "Informe id, nome e curso válidos",
    });
    return;
  }

  aluno.nome = nome.trim();
  aluno.curso = curso.trim();

  res.json(aluno);
});

router.delete("/", (req, res) => {
  const { id } = req.body;
  const indice = alunos.findIndex((item) => item.id === Number(id));

  if (indice === -1) {
    res.status(404).json({ mensagem: "Aluno não encontrado" });
    return;
  }

  alunos.splice(indice, 1);
  res.status(204).send();
});

export default router;
