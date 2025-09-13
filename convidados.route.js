const { Router } = require('express');
const router = Router();

let proximoId = 1;
let convidados = [
  { id: proximoId++, nome: "Ana Souza", jogo: "valorant" }
];

const jogosValidos = ["cs", "valorant", "lol", "dota"];

// GET - lista completa
router.get('/', (req, res) => {
  res.status(200).json(convidados);
});

// POST - criar convidado
router.post('/', (req, res) => {
  const { nome, jogo } = req.body;

  if (!nome || typeof nome !== 'string') {
    return res.status(400).json({ erro: "Campo 'nome' é obrigatório e deve ser string." });
  }
  if (!jogo || !jogosValidos.includes(jogo.toLowerCase())) {
    return res.status(400).json({ erro: "Campo 'jogo' inválido. Use cs, valorant, lol ou dota." });
  }

  const novo = { id: proximoId++, nome, jogo: jogo.toLowerCase() };
  convidados.push(novo);
  res.status(201).json(novo);
});

// PUT - atualizar convidado existente
router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const convidado = convidados.find(c => c.id === id);

  if (!convidado) {
    return res.status(404).json({ erro: "Convidado não encontrado." });
  }

  const { nome, jogo } = req.body;

  if (nome !== undefined) {
    if (typeof nome !== 'string') {
      return res.status(400).json({ erro: "Campo 'nome' deve ser string." });
    }
    convidado.nome = nome;
  }

  if (jogo !== undefined) {
    if (!jogosValidos.includes(jogo.toLowerCase())) {
      return res.status(400).json({ erro: "Campo 'jogo' inválido. Use cs, valorant, lol ou dota." });
    }
    convidado.jogo = jogo.toLowerCase();
  }

  res.status(200).json(convidado);
});

// DELETE - remover convidado
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = convidados.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: "Convidado não encontrado." });
  }

  convidados.splice(index, 1);
  res.status(200).json({ mensagem: "Convidado removido com sucesso." });
});

// Rota de reset (usada só nos testes)
router.delete('/__reset/all', (req, res) => {
  proximoId = 1;
  convidados = [
    { id: proximoId++, nome: "Ana Souza", jogo: "valorant" }
  ];
  res.status(200).json({ mensagem: "Lista resetada." });
});

module.exports = router;
