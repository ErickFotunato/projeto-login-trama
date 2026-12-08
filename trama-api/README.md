# Macyp API

API REST do **Macyp Mobile**, app Flutter de capacitação para colaboradoras
(projeto semestral de Programação para Dispositivos Móveis – USCS).

**Stack:** Node.js · Express · MySQL · JWT

## Como rodar localmente

1. Instale Node 18+ e MySQL 8+.
2. Crie o banco e popule com dados de exemplo:
   ```bash
   mysql -u root -p < database/schema.sql
   mysql -u root -p < database/seed.sql
   ```
3. Configure as variáveis de ambiente:
   ```bash
   cp .env.example .env   # edite com sua senha do MySQL e um JWT_SECRET
   ```
4. Instale e inicie:
   ```bash
   npm install
   npm run dev
   ```
5. Teste: `http://localhost:3000/health` deve retornar `{"status":"ok"}`.

> **Flutter no emulador Android:** use `http://10.0.2.2:3000` no lugar de `localhost`.
> Em dispositivo físico, use o IP da sua máquina na rede (ex.: `http://192.168.0.10:3000`).

## Endpoints

| Método | Rota | Auth | Descrição |
|---|---|---|---|
| GET | `/health` | não | Verifica se a API está no ar |
| POST | `/auth/register` | não | Cadastro `{nome, email, senha}` |
| POST | `/auth/login` | não | Login `{email, senha}` → retorna `token` |
| GET | `/cursos` | não | Lista de cursos |
| GET | `/cursos/:id` | não | Curso com suas aulas |
| POST | `/cursos/:id/inscricao` | sim | Inscreve o usuário no curso |
| GET | `/progresso` | sim | Progresso do usuário em cada curso |
| POST | `/progresso` | sim | Marca aula como concluída `{aula_id}` |

Rotas autenticadas exigem o header `Authorization: Bearer <token>`.

### Exemplos

```bash
# Cadastro
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"nome":"Ana","email":"ana@teste.com","senha":"123456"}'

# Listar cursos
curl http://localhost:3000/cursos

# Inscrever-se no curso 1 (use o token recebido no login)
curl -X POST http://localhost:3000/cursos/1/inscricao \
  -H "Authorization: Bearer SEU_TOKEN"

# Marcar aula 1 como concluída
curl -X POST http://localhost:3000/progresso \
  -H "Authorization: Bearer SEU_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"aula_id":1}'

# Ver progresso
curl http://localhost:3000/progresso -H "Authorization: Bearer SEU_TOKEN"
```

## Modelo de dados

`usuarios` · `categorias` · `cursos` · `aulas` · `inscricoes` · `progresso_aulas`
(definição completa em `database/schema.sql`).

## Próximas etapas

Recuperação de senha, certificados de conclusão e painel do administrador
(cadastro de cursos, upload de vídeos e métricas).
