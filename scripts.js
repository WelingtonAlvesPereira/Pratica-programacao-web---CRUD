async function GET() {
  try {
    const response = await fetch("https://proweb.leoproti.com.br/alunos", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Falha ao buscar dados:", error);
    return [];
  }
}

let tbody = document.getElementById("tbody");

async function exibir() {
  let strin = ``;
  const vetor = await GET();

  for (let i = 0; i < vetor.length; i++) {
    strin += `
        <tr>
            <td>${vetor[i].nome}</td>
            <td>${vetor[i].turma}</td>
            <td>${vetor[i].curso}</td>
            <td>${vetor[i].matricula}</td>
            <td>
                <button id="btn" onclick="excluir(${vetor[i].id})">Deletar</button>
               <button id="btn" onclick="editar(${vetor[i].id})">Editar</button>
            </td>
        </tr>`;
  }

  tbody.innerHTML = strin;
}

exibir();

async function excluir(id) {
  DELETE(id)
    .then(() => {
      console.log("Deletando");
      window.location.reload();
    })
    .catch(() => {
      console.log("ERROR: ");
    });
}

async function DELETE(id) {
  try {
    const response = await fetch(
      `https://proweb.leoproti.com.br/alunos/${id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Falha ao buscar dados:", error);
  }
}

let forms = document.querySelector("form");
let nome = document.getElementById("nome");
let turma = document.getElementById("turma");
let curso = document.getElementById("curso");
let matricula = document.getElementById("matricula");

forms.addEventListener("submit", async (e) => {
  e.preventDefault();

  POST({
    nome: nome.value,
    turma: turma.value,
    curso: curso.value,
    matricula: matricula.value,
  })
    .then(() => console.log("cadastrado"))
    .catch(() => console.log("falha ao cadastrar"));
});

async function POST(body) {
  try {
    const response = await fetch("https://proweb.leoproti.com.br/alunos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Falha ao buscar dados:", error);
  }
}

async function editar(id) {
  let pagina = "editar.html";
  window.location.href = `${pagina}?id=${id}`;
}
