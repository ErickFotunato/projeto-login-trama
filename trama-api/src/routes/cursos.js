const express = require('express');
const db = require('../db');
const autenticar = require('../middleware/auth');

const router = express.Router();

// GET /cursos  (público)
router.get('/', async (req, res, next) => {
  try {
    const [cursos] = await db.query(`
      SELECT c.id, c.titulo, c.descricao, c.carga_horaria_min,
             cat.nome AS categoria,
             (SELECT COUNT(*) FROM aulas a WHERE a.curso_id = c.id) AS total_aulas
      FROM cursos c
      JOIN categorias cat ON cat.id = c.categoria_id
      ORDER BY c.titulo
    `);
    res.json(cursos);
  } catch (err) {
    next(err);
  }
});

// GET /cursos/:id  (público) - curso + lista de aulas
router.get('/:id', async (req, res, next) => {
  try {
    const [cursos] = await db.query(
      `SELECT c.id, c.titulo, c.descricao, c.carga_horaria_min, cat.nome AS categoria
       FROM cursos c
       JOIN categorias cat ON cat.id = c.categoria_id
       WHERE c.id = ?`,
      [req.params.id]
    );
    if (cursos.length === 0) {
      return res.status(404).json({ erro: 'Curso não encontrado.' });
    }

    const [aulas] = await db.query(
      `SELECT id, titulo, descricao, video_url, ordem
       FROM aulas WHERE curso_id = ? ORDER BY ordem`,
      [req.params.id]
    );
    res.json({ ...cursos[0], aulas });
  } catch (err) {
    next(err);
  }
});

// POST /cursos/:id/inscricao  (autenticado)
router.post('/:id/inscricao', autenticar, async (req, res, next) => {
  try {
    const [cursos] = await db.query('SELECT id FROM cursos WHERE id = ?', [req.params.id]);
    if (cursos.length === 0) {
      return res.status(404).json({ erro: 'Curso não encontrado.' });
    }

    await db.query(
      'INSERT IGNORE INTO inscricoes (usuario_id, curso_id) VALUES (?, ?)',
      [req.usuario.id, req.params.id]
    );
    res.status(201).json({ mensagem: 'Inscrição realizada.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
