-- Dados de exemplo para testar o app
USE trama;

INSERT INTO categorias (nome) VALUES
  ('Tratamento de imagem'),
  ('Fotografia'),
  ('Edição de vídeo');

INSERT INTO cursos (categoria_id, titulo, descricao, carga_horaria_min) VALUES
  (1, 'Fundamentos do tratamento de imagem',
      'Conceitos básicos de cor, luz e retoque para produção de moda e beleza.', 120),
  (1, 'Retoque de pele e beleza',
      'Técnicas de retoque natural em fotografias de beleza e publicidade.', 90),
  (2, 'Iluminação para produção de moda',
      'Esquemas de luz para ensaios de moda e campanhas.', 60);

INSERT INTO aulas (curso_id, titulo, descricao, video_url, ordem) VALUES
  (1, 'Introdução ao tratamento de imagem', 'Visão geral do fluxo de trabalho.', 'https://exemplo.com/video1', 1),
  (1, 'Ajustes de cor e exposição',         'Balanço de branco, curvas e níveis.', 'https://exemplo.com/video2', 2),
  (1, 'Máscaras e camadas',                 'Edição não destrutiva.',              'https://exemplo.com/video3', 3),
  (2, 'Frequência de separação',            'Técnica clássica de retoque de pele.', 'https://exemplo.com/video4', 1),
  (2, 'Dodge and burn',                     'Esculpir luz e sombra.',               'https://exemplo.com/video5', 2),
  (3, 'Luz natural x luz de estúdio',       'Quando usar cada uma.',                'https://exemplo.com/video6', 1),
  (3, 'Esquemas básicos de iluminação',     'Butterfly, loop e Rembrandt.',         'https://exemplo.com/video7', 2);
