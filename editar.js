const urlParams = new URLSearchParams(window.location.search);

const id = urlParams.get("id");

let informacao = document.getElementById("informacao");

async function exebir() {
  const vetor = await GET();

  let forms = ` <form  style="width: 500px">
        <label for="">Nome</label>
        <input
          type="text"
          class="form-control"
          id="nome"
           value="${vetor.nome}"
          placeholder="Digite seu Nome"
        />
        <label for="">turma</label>
        <input
          type="text"
          id="turma"
          class="form-control"
            value="${vetor.turma}"
          placeholder="Digite seu turma"
        />
        <label for="">curso</label>
        <input
          type="text"
          id="curso"
          class="form-control"
            value="${vetor.curso}"
          placeholder="Digite seu curso"
        />
        <label for="">matricula</label>
        <input
          type="text"
          id="matricula"
            value="${vetor.matricula}"
          class="form-control"
          placeholder="Digite seu matricula"
        />
        <input type="submit" class="mt-3" value="Cadastrar" />
      </form>`;

  informacao.innerHTML = forms;

  let formss = document.querySelector("form");
  let nome = document.getElementById("nome");
  let turma = document.getElementById("turma");
  let curso = document.getElementById("curso");
  let matricula = document.getElementById("matricula");

  formss.addEventListener("submit", async (e) => {
    e.preventDefault();

    PUT({
      nome: nome.value,
      turma: turma.value,
      curso: curso.value,
      matricula: matricula.value,
    })
      .then(() => console.log("cadastrado"))
      .catch(() => console.log("falha ao cadastrar"));
  });
}

exebir();

async function PUT(body) {
  try {
    const response = await fetch(
      `https://proweb.leoproti.com.br/alunos/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }
    );

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Falha ao buscar dados:", error);
  }
}

async function GET() {
  try {
    const response = await fetch(
      `https://proweb.leoproti.com.br/alunos/${id}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Falha ao buscar dados:", error);
    return [];
  }
}
