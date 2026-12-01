import { useState } from "react";
import "./App.css";

const personagens = [
  { nome: "Link", imagem: "/img/personagens/link.png", tipo: "heroi", papel: "Herói do Tempo", descricao: "Garoto Kokiri que cresce em Hyrule. Usa a Master Sword e a ocarina." },
  { nome: "Princesa Zelda", imagem: "/img/personagens/zelda.png", tipo: "aliado", papel: "Princesa de Hyrule", descricao: "Prevê a ameaça de Ganondorf e guia Link." },
  { nome: "Navi", imagem: "/img/personagens/navi.png", tipo: "aliado", papel: "Fada guia", descricao: "Acompanha Link e dá dicas durante a aventura." },
  { nome: "Saria", imagem: "/img/personagens/saria.png", tipo: "aliado", papel: "Amiga Kokiri", descricao: "Melhor amiga de Link e Sábia da Floresta." },
  { nome: "Impa", imagem: "/img/personagens/impa.png", tipo: "aliado", papel: "Guardiã de Zelda", descricao: "Da raça Sheikah, protege a princesa." },
  { nome: "Darunia", imagem: "/img/personagens/darunia.png", tipo: "aliado", papel: "Líder dos Gorons", descricao: "Chefe dos Gorons e Sábio do Fogo." },
  { nome: "Grande Árvore Deku", imagem: "/img/personagens/arvore-deku.png", tipo: "aliado", papel: "Guardião da floresta", descricao: "Pede ajuda a Link no início da história." },
  { nome: "Ganondorf", imagem: "/img/personagens/ganondorf.png", tipo: "vilao", papel: "Rei dos Gerudo", descricao: "Quer a Triforce para dominar Hyrule." },
];

const cancoes = [
  { nome: "Zelda's Lullaby", efeito: "Abre passagens ligadas à família real" },
  { nome: "Epona's Song", efeito: "Chama a égua Epona" },
  { nome: "Saria's Song", efeito: "Permite falar com Saria à distância" },
  { nome: "Sun's Song", efeito: "Alterna entre dia e noite" },
  { nome: "Song of Time", efeito: "Move blocos e abre a Porta do Tempo" },
  { nome: "Song of Storms", efeito: "Faz chover" },
];

const perguntas = [
  { texto: "1. Em qual console o jogo foi lançado?", opcoes: ["Super Nintendo", "Nintendo 64", "GameCube"], correta: 1 },
  { texto: "2. Qual canção alterna entre dia e noite?", opcoes: ["Sun's Song", "Song of Storms", "Epona's Song"], correta: 0 },
  { texto: "3. Quem é o grande vilão?", opcoes: ["Ganondorf", "Darunia", "Saria"], correta: 0 },
  { texto: "4. Qual fada acompanha Link?", opcoes: ["Tatl", "Navi", "Tael"], correta: 1 },
  { texto: "5. Quem compôs a trilha sonora?", opcoes: ["Koji Kondo", "Nobuo Uematsu", "Shigeru Miyamoto"], correta: 0 },
];

function Jogo() {
  return (
    <div>
      <h2>Uma aventura entre dois tempos</h2>
      <img className="triforce" src="/img/triforce.svg" alt="Triforce" />
      <p>
        Lançado em 1998 para o Nintendo 64, Ocarina of Time leva Link de
        criança da floresta a herói de Hyrule.
      </p>

      <h2>Ficha técnica</h2>
      <table>
        <tbody>
          <tr><th>Item</th><th>Informação</th></tr>
          <tr><td>Plataforma</td><td>Nintendo 64</td></tr>
          <tr><td>Lançamento</td><td>1998</td></tr>
          <tr><td>Gênero</td><td>Ação e aventura</td></tr>
          <tr><td>Produtor</td><td>Shigeru Miyamoto</td></tr>
          <tr><td>Trilha sonora</td><td>Koji Kondo</td></tr>
        </tbody>
      </table>

      <h2>A história</h2>
      <ol>
        <li>Link vive entre os Kokiri e recebe a fada Navi.</li>
        <li>Ele conhece a princesa Zelda e descobre o plano de Ganondorf.</li>
        <li>Link pega a Master Sword e dorme por sete anos.</li>
        <li>Adulto, ele desperta os Sábios nos templos.</li>
        <li>Com a ajuda de Zelda, Link derrota Ganon.</li>
      </ol>
    </div>
  );
}

function Personagens() {
  const [filtro, setFiltro] = useState("todos"); 
  const [aberto, setAberto] = useState("");     


  const lista = personagens.filter(function (p) {
    return filtro === "todos" || p.tipo === filtro;
  });

  return (
    <div>
      <h2>Personagens</h2>
      <button onClick={() => setFiltro("todos")}>Todos</button>
      <button onClick={() => setFiltro("heroi")}>Heróis</button>
      <button onClick={() => setFiltro("aliado")}>Aliados</button>
      <button onClick={() => setFiltro("vilao")}>Vilões</button>

      <div className="grade">
        {lista.map((p) => (
          <div className="card" key={p.nome}>
            <img src={p.imagem} alt={p.nome} />
            <h3>{p.nome}</h3>
            <p>{p.papel}</p>
            <button onClick={() => setAberto(aberto === p.nome ? "" : p.nome)}>
              {aberto === p.nome ? "Esconder" : "Ver detalhes"}
            </button>
            {aberto === p.nome && <p>{p.descricao}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

function Quiz() {
  const [respostas, setRespostas] = useState({}); // ex.: { 0: 1, 1: 0 }
  const [resultado, setResultado] = useState("");

  function corrigir(evento) {
    evento.preventDefault();

    let acertos = 0;
    for (let i = 0; i < perguntas.length; i++) {
      if (respostas[i] === perguntas[i].correta) {
        acertos = acertos + 1;
      }
    }

    if (Object.keys(respostas).length < perguntas.length) {
      setResultado("Responda todas as perguntas.");
    } else if (acertos >= 3) {
      setResultado("Você acertou " + acertos + " de 5. Muito bem!");
    } else {
      setResultado("Você acertou " + acertos + " de 5. Tente de novo!");
    }
  }

  return (
    <div>
      <h2>Canções da ocarina</h2>
      <table>
        <tbody>
          <tr><th>Canção</th><th>O que faz</th></tr>
          {cancoes.map((c) => (
            <tr key={c.nome}><td>{c.nome}</td><td>{c.efeito}</td></tr>
          ))}
        </tbody>
      </table>

      <h2>Quiz</h2>
      <form onSubmit={corrigir}>
        {perguntas.map((p, i) => (
          <div className="pergunta" key={i}>
            <p><b>{p.texto}</b></p>
            {p.opcoes.map((opcao, j) => (
              <label key={j}>
                <input
                  type="radio"
                  name={"pergunta" + i}
                  onChange={() => setRespostas({ ...respostas, [i]: j })}
                />
                {opcao}
              </label>
            ))}
          </div>
        ))}
        <button type="submit">Corrigir</button>
      </form>
      <p><b>{resultado}</b></p>
    </div>
  );
}

export default function App() {
  const [pagina, setPagina] = useState("jogo");
  const [noite, setNoite] = useState(false);

  return (
    <div className={noite ? "app noite" : "app"}>
      <header>
        <h1>Zelda: Ocarina of Time</h1>
        <nav>
          <button onClick={() => setPagina("jogo")}>O Jogo</button>
          <button onClick={() => setPagina("personagens")}>Personagens</button>
          <button onClick={() => setPagina("quiz")}>Canções e Quiz</button>
          <button onClick={() => setNoite(!noite)}>
            {noite ? "Modo dia" : "Modo noite"}
          </button>
        </nav>
      </header>

      <main>
        {pagina === "jogo" && <Jogo />}
        {pagina === "personagens" && <Personagens />}
        {pagina === "quiz" && <Quiz />}
      </main>
    </div>
  );
}
