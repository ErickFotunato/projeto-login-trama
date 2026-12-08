import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tela, setTela] = useState('login');
  const [usuarioLogado, setUsuarioLogado] = useState(null);
  const [cursos, setCursos] = useState([]);
  const [cursoSelecionado, setCursoSelecionado] = useState(null);
  const [progresso, setProgresso] = useState([]);
  const [abaDashboard, setAbaDashboard] = useState('cursos');
  const [email, setEmail] = useState('');
  const [nome, setNome] = useState('');
  const [emailRecuperacao, setEmailRecuperacao] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');

  useEffect(() => {
    async function buscarCursos() {
      try {
        const resposta = await fetch('http://localhost:3000/cursos');
        const dados = await resposta.json();

        console.log('Cursos recebidos pela API:', dados);

        if (resposta.ok) {
          setCursos(dados);
        }
      } catch (erro) {
        console.error('Erro ao buscar cursos:', erro);
      }
    }

    buscarCursos();
  }, []);

  useEffect(() => {
    async function buscarProgresso() {
      const token = localStorage.getItem('token');

      if (!token) return;

      try {
        const resposta = await fetch('http://localhost:3000/progresso', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        const dados = await resposta.json();

        if (resposta.ok) {
          setProgresso(dados);
        }
      } catch (erro) {
        console.error('Erro ao buscar progresso:', erro);
      }
    }

    buscarProgresso();
  }, [usuarioLogado]);

  async function concluirAula(aulaId) {
    const token = localStorage.getItem('token');

    try {
      const resposta = await fetch('http://localhost:3000/progresso', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ aula_id: aulaId })
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        alert(dados.erro);
        return;
      }

      alert('Aula concluída com sucesso!');

      const atualizacao = await fetch('http://localhost:3000/progresso', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const novoProgresso = await atualizacao.json();

      if (atualizacao.ok) {
        setProgresso(novoProgresso);
      }
    } catch (erro) {
      console.error('Erro ao concluir aula:', erro);
    }
  }

  return (
    <>
      <header className="header">
        <div className="logo">TRAMA</div>

        <nav className="menu">
          <div className="user-icon">◉</div>
          <div className="hamburguer">☰</div>
        </nav>
      </header>

      <div className="background"></div>

      <main className={tela === 'dashboard' ? 'dashboard' : 'login-container'}>
        <section className={tela === 'dashboard' ? 'dashboard-content' : 'login-box'}>

          {tela === 'login' ? (
            <>
              <h1>Login</h1>

              <form onSubmit={async (e) => {
                e.preventDefault();

                try {
                  const resposta = await fetch('http://localhost:3000/auth/login', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ email, senha })
                  });

                  const dados = await resposta.json();

                  if (!resposta.ok) {
                    alert(dados.erro || 'E-mail ou senha inválidos.');
                    return;
                  }

                  localStorage.setItem('token', dados.token);
                  localStorage.setItem('usuario', JSON.stringify(dados.usuario));

                  setUsuarioLogado(dados.usuario);
                  setTela('dashboard');
                  setSenha('');

                } catch (erro) {
                  alert('Não foi possível conectar ao servidor.');
                }
              }}>
                <div className="input-box">
                  <input
                    type="email"
                    placeholder="E-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="input-box">
                  <input
                    type="password"
                    placeholder="Senha"
                    required
                    minLength={6}
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                  />
                </div>

                <button type="submit">Entrar</button>
              </form>

              <div className="links">
                <p>
                  Não tem uma conta?{' '}
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setTela('cadastro');
                    }}
                  >
                    Cadastre-se
                  </a>
                </p>

                <p>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setTela('recuperacao');
                    }}
                  >
                    Esqueci minha senha
                  </a>
                </p>
              </div>
            </>
          ) : tela === 'cadastro' ? (
            <>
              <h1>Cadastro</h1>

              <form
                onSubmit={async (e) => {
                  e.preventDefault();

                  if (senha !== confirmarSenha) {
                    alert('As senhas não coincidem!');
                    return;
                  }

                  try {
                    const resposta = await fetch('http://localhost:3000/auth/register', {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                      },
                      body: JSON.stringify({
                        nome,
                        email,
                        senha,
                      }),
                    });

                    const dados = await resposta.json();

                    if (!resposta.ok) {
                      alert(dados.erro || 'Erro ao realizar cadastro.');
                      return;
                    }

                    alert('Cadastro realizado com sucesso!');
                    setTela('login');
                  } catch (erro) {
                    alert('Não foi possível conectar ao servidor.');
                  }
                }}
              >
                <div className="input-box">
                  <input
                    type="text"
                    placeholder="Nome completo"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    required
                  />
                </div>

                <div className="input-box">
                  <input
                    type="email"
                    placeholder="E-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="input-box">
                  <input
                    type="password"
                    placeholder="Senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    required
                    minLength={6}
                  />
                </div>

                <div className="input-box">
                  <input
                    type="password"
                    placeholder="Confirmar senha"
                    value={confirmarSenha}
                    onChange={(e) => setConfirmarSenha(e.target.value)}
                    required
                    minLength={6}
                  />
                </div>

                <button type="submit">Cadastrar</button>
              </form>

              <div className="links">
                <p>
                  Já tem uma conta?{' '}
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setTela('login');
                    }}
                  >
                    Entrar
                  </a>
                </p>
              </div>
            </>
          ) : tela === 'recuperacao' ? (
            <>
              <h1>Recuperar senha</h1>

              <form onSubmit={(e) => {
                e.preventDefault();
                alert('Se o e-mail estiver cadastrado, você receberá as instruções de recuperação.');
              }}>
                <div className="input-box">
                  <input
                    type="email"
                    placeholder="Digite seu e-mail"
                    value={emailRecuperacao}
                    onChange={(e) => setEmailRecuperacao(e.target.value)}
                    required
                  />
                </div>

                <button type="submit">Enviar</button>
              </form>

              <div className="links">
                <p>
                  <a href="#" onClick={(e) => {
                    e.preventDefault();
                    setTela('login');
                  }}>
                    Voltar para o login
                  </a>
                </p>
              </div>
            </>
          ) : tela === 'dashboard' ? (
            <>
              {cursoSelecionado ? (
                <div className="curso-detalhes">
                  <h2>{cursoSelecionado.titulo}</h2>
                  <p>{cursoSelecionado.descricao}</p>
                  <p>Categoria: {cursoSelecionado.categoria}</p>

                  <h3>Aulas do curso</h3>

                  {cursoSelecionado.aulas.map((aula) => (
                    <div key={aula.id} className="aula-card">
                      <h4>{aula.ordem}. {aula.titulo}</h4>
                      <p>{aula.descricao}</p>
                      <button onClick={() => concluirAula(aula.id)}>
                        Concluir aula
                      </button>
                    </div>
                  ))}

                  <button onClick={async () => {
                    try {
                      const resposta = await fetch(
                        `http://localhost:3000/cursos/${cursoSelecionado.id}/inscricao`,
                        {
                          method: 'POST',
                          headers: {
                            'Authorization': `Bearer ${localStorage.getItem('token')}`
                          }
                        }
                      );

                      const dados = await resposta.json();

                      if (!resposta.ok) {
                        alert(dados.erro || 'Erro ao realizar inscrição.');
                        return;
                      }

                      alert('Inscrição realizada com sucesso!');
                    } catch (erro) {
                      alert('Não foi possível realizar a inscrição.');
                    }
                  }}>
                    Inscrever-se
                  </button>

                  <button onClick={() => setCursoSelecionado(null)}>
                    Voltar
                  </button>
                </div>
              ) : (
                <>
                  {abaDashboard === 'cursos' && (
                    <div className="cursos-container">
                      {cursos.length > 0 ? (
                        cursos.map((curso) => (
                          <div className="curso-card" key={curso.id}>
                            <h3>{curso.titulo}</h3>
                            <p>{curso.descricao}</p>
                            <p>Categoria: {curso.categoria}</p>
                            <p>Aulas disponíveis: {curso.total_aulas}</p>

                            <button onClick={async () => {
                              try {
                                const resposta = await fetch(
                                  `http://localhost:3000/cursos/${curso.id}`
                                );
                                const dados = await resposta.json();

                                if (resposta.ok) {
                                  setCursoSelecionado(dados);
                                } else {
                                  alert(dados.erro || 'Erro ao carregar curso.');
                                }
                              } catch (erro) {
                                alert('Não foi possível carregar o curso.');
                              }
                            }}>
                              Ver curso
                            </button>
                          </div>
                        ))
                      ) : (
                        <p>Nenhum curso disponível no momento.</p>
                      )}
                    </div>
                  )}

                  {abaDashboard === 'progresso' && (
                    <div className="progresso-container">
                      <h2>Meu progresso</h2>

                      {progresso.length > 0 ? (
                        progresso.map((item) => (
                          <div className="progresso-card" key={item.curso_id}>
                            <h3>{item.titulo}</h3>
                            <p>
                              {item.aulas_concluidas} de {item.total_aulas} aulas concluídas
                            </p>

                            <div className="progresso-info">
                              <progress value={item.percentual} max="100" />
                              <span>{item.percentual}%</span>
                            </div>

                            {item.concluido && (
                              <p className="curso-concluido">Curso concluído</p>
                            )}
                          </div>
                        ))
                      ) : (
                        <p>Você ainda não está inscrito em nenhum curso.</p>
                      )}
                    </div>
                  )}
                </>
              )}

              <div className="dashboard-abas">
                <button
                  className={abaDashboard === 'cursos' ? 'aba-ativa' : ''}
                  onClick={() => {
                    setCursoSelecionado(null);
                    setAbaDashboard('cursos');
                  }}
                >
                  <span className="aba-icone">▤</span>
                  <span>Meus cursos</span>
                </button>

                <button
                  className={abaDashboard === 'progresso' ? 'aba-ativa' : ''}
                  onClick={() => {
                    setCursoSelecionado(null);
                    setAbaDashboard('progresso');
                  }}
                >
                  <span className="aba-icone">▥</span>
                  <span>Meu progresso</span>
                </button>
              </div>

              <div className="links">
                <button onClick={() => {
                  localStorage.removeItem('token');
                  localStorage.removeItem('usuario');
                  setUsuarioLogado(null);
                  setEmail('');
                  setSenha('');
                  setTela('login');
                }}>
                  Sair
                </button>
              </div>
            </>
          ) : null}

        </section>
      </main>
    </>
  );
}

export default App;