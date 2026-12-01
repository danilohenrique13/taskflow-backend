const express = require('express');
const mongoose = require('mongoose');
const Tarefa = require('../models/Tarefa');

const router = express.Router();

// Valida o corpo da requisição. Retorna uma mensagem de erro ou null.
function validarCorpo(body) {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return 'O corpo da requisição deve ser um objeto JSON.';
  }
  if (typeof body.titulo !== 'string' || body.titulo.trim() === '') {
    return 'O título é obrigatório.';
  }
  if (body.descricao !== undefined && typeof body.descricao !== 'string') {
    return 'A descrição deve ser um texto.';
  }
  if (body.concluida !== undefined && typeof body.concluida !== 'boolean') {
    return 'O campo concluida deve ser verdadeiro ou falso.';
  }
  return null;
}

// Verifica o formato do ID antes de consultar o banco
function validarId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ erro: 'ID inválido.' });
  }
  next();
}

// GET /api/tarefas - listar todas
router.get('/', async (req, res, next) => {
  try {
    const tarefas = await Tarefa.find().sort({ createdAt: -1 });
    res.status(200).json(tarefas);
  } catch (erro) {
    next(erro);
  }
});

// GET /api/tarefas/:id - buscar uma
router.get('/:id', validarId, async (req, res, next) => {
  try {
    const tarefa = await Tarefa.findById(req.params.id);
    if (!tarefa) return res.status(404).json({ erro: 'Tarefa não encontrada.' });
    res.status(200).json(tarefa);
  } catch (erro) {
    next(erro);
  }
});

// POST /api/tarefas - cadastrar
router.post('/', async (req, res, next) => {
  try {
    const mensagem = validarCorpo(req.body);
    if (mensagem) return res.status(400).json({ erro: mensagem });

    const { titulo, descricao, concluida } = req.body;
    const tarefa = await Tarefa.create({ titulo, descricao, concluida });
    res.status(201).json(tarefa);
  } catch (erro) {
    next(erro);
  }
});

// PUT /api/tarefas/:id - editar
router.put('/:id', validarId, async (req, res, next) => {
  try {
    const mensagem = validarCorpo(req.body);
    if (mensagem) return res.status(400).json({ erro: mensagem });

    const { titulo, descricao, concluida } = req.body;
    const tarefa = await Tarefa.findByIdAndUpdate(
      req.params.id,
      { titulo, descricao, concluida },
      { new: true, runValidators: true }
    );
    if (!tarefa) return res.status(404).json({ erro: 'Tarefa não encontrada.' });
    res.status(200).json(tarefa);
  } catch (erro) {
    next(erro);
  }
});

// DELETE /api/tarefas/:id - excluir
router.delete('/:id', validarId, async (req, res, next) => {
  try {
    const tarefa = await Tarefa.findByIdAndDelete(req.params.id);
    if (!tarefa) return res.status(404).json({ erro: 'Tarefa não encontrada.' });
    res.status(200).json({ mensagem: 'Tarefa excluída com sucesso.' });
  } catch (erro) {
    next(erro);
  }
});

module.exports = router;
