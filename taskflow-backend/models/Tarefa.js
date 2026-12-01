const mongoose = require('mongoose');

const tarefaSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, 'O título é obrigatório.'],
      trim: true,
    },
    descricao: {
      type: String,
      default: '',
      trim: true,
    },
    concluida: {
      type: Boolean,
      default: false,
    },
  },
  // Gera apenas o campo createdAt
  { timestamps: { createdAt: true, updatedAt: false } }
);

module.exports = mongoose.model('Tarefa', tarefaSchema);
