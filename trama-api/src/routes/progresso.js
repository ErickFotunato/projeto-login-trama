const express = require('express');
const db = require('../db');
const autenticar = require('../middleware/auth');

const router = express.Router();
router.use(autenticar);

// GET /progresso - progresso do usuário logado em cada curso inscrito
router.get('/', async (req, res, next) => {
  try {
    const [linhas] = await db.query(
      `SELECT c.id AS curso_id, c.titulo,
              (SELECT COUNT(*) FROM aulas a WHERE a.curso_id = c.id) AS total_aulas,
              (SELECT COUNT(*) FROM progresso_aulas p
                 JOIN aulas a ON a.id = p.aula_id
                WHERE p.usuario_id = i.usuario_id AND a.curso_id = c.id) AS aulas_concluidas
       FROM inscricoes i
       JOIN cursos c ON c.id = i.curso_id
       WHERE i.usuario_id = ?
       ORDER BY i.inscrito_em DESC`,
      [req.usuario.id]
    );

    const progresso = linhas.map((l) => ({
      ...l,
      percentual: l.total_aulas ? Math.round((l.aulas_concluidas / l.total_aulas) * 100) : 0,
      concluido: l.total_aulas > 0 && l.aulas_concluidas >= l.total_aulas,
    }));
    res.json(progresso);
  } catch (err) {
    next(err);
  }
});

// POST /progresso  body: { "aula_id": 1 }
router.post('/', async (req, res, next) => {
  try {
    const aulaId = Number(req.body.aula_id);
    if (!Number.isInteger(aulaId) || aulaId <= 0) {
      return res.status(400).json({ erro: 'Informe um aula_id válido.' });
    }

    const [aulas] = await db.query('SELECT curso_id FROM aulas WHERE id = ?', [aulaId]);
    if (aulas.length === 0) {
      return res.status(404).json({ erro: 'Aula não encontrada.' });
    }

    const [insc] = await db.query(
      'SELECT 1 FROM inscricoes WHERE usuario_id = ? AND curso_id = ?',
      [req.usuario.id, aulas[0].curso_id]
    );
    if (insc.length === 0) {
      return res.status(403).json({ erro: 'Inscreva-se no curso antes de registrar progresso.' });
    }

    await db.query(
      'INSERT IGNORE INTO progresso_aulas (usuario_id, aula_id) VALUES (?, ?)',
      [req.usuario.id, aulaId]
    );
    res.status(201).json({ mensagem: 'Aula marcada como concluída.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
