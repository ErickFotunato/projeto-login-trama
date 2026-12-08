-- Trama API - schema inicial (MySQL 8+)
-- Execute: mysql -u root -p < database/schema.sql

CREATE DATABASE IF NOT EXISTS trama
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE trama;

CREATE TABLE IF NOT EXISTS usuarios (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nome        VARCHAR(100) NOT NULL,
  email       VARCHAR(150) NOT NULL UNIQUE,
  senha_hash  VARCHAR(255) NOT NULL,
  perfil      ENUM('colaborador', 'administrador') NOT NULL DEFAULT 'colaborador',
  criado_em   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categorias (
  id    INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nome  VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS cursos (
  id                INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  categoria_id      INT UNSIGNED NOT NULL,
  titulo            VARCHAR(150) NOT NULL,
  descricao         TEXT,
  carga_horaria_min INT UNSIGNED NOT NULL DEFAULT 0,
  criado_em         TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_cursos_categoria
    FOREIGN KEY (categoria_id) REFERENCES categorias (id)
);

CREATE TABLE IF NOT EXISTS aulas (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  curso_id   INT UNSIGNED NOT NULL,
  titulo     VARCHAR(150) NOT NULL,
  descricao  TEXT,
  video_url  VARCHAR(255),
  ordem      INT UNSIGNED NOT NULL,
  UNIQUE KEY uq_aulas_curso_ordem (curso_id, ordem),
  CONSTRAINT fk_aulas_curso
    FOREIGN KEY (curso_id) REFERENCES cursos (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS inscricoes (
  usuario_id   INT UNSIGNED NOT NULL,
  curso_id     INT UNSIGNED NOT NULL,
  inscrito_em  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (usuario_id, curso_id),
  CONSTRAINT fk_insc_usuario
    FOREIGN KEY (usuario_id) REFERENCES usuarios (id) ON DELETE CASCADE,
  CONSTRAINT fk_insc_curso
    FOREIGN KEY (curso_id) REFERENCES cursos (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS progresso_aulas (
  usuario_id    INT UNSIGNED NOT NULL,
  aula_id       INT UNSIGNED NOT NULL,
  concluida_em  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (usuario_id, aula_id),
  CONSTRAINT fk_prog_usuario
    FOREIGN KEY (usuario_id) REFERENCES usuarios (id) ON DELETE CASCADE,
  CONSTRAINT fk_prog_aula
    FOREIGN KEY (aula_id) REFERENCES aulas (id) ON DELETE CASCADE
);
