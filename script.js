let empresas = JSON.parse(localStorage.getItem("empresas")) || [];

function salvarLocal() {
  localStorage.setItem("empresas", JSON.stringify(empresas));
}

function render() {
  const tabela = document.getElementById("tabela");
  tabela.innerHTML = "";

  empresas.forEach((empresa, index) => {
    tabela.innerHTML += `
      <tr>
        <td>${empresa.nome}</td>
        <td>${empresa.cnpj}</td>
        <td>${empresa.email}</td>
        <td>${empresa.status}</td>
        <td>
          <button onclick="editar(${index})">Editar</button>
          <button onclick="visualizar(${index})">Ver</button>
          <button onclick="excluir(${index})">Excluir</button>
        </td>
      </tr>
    `;
  });
}

function abrirModal() {
  document.getElementById("modal").style.display = "block";
  document.getElementById("tituloModal").innerText = "Nova Empresa";
  limpar();
}

function fecharModal() {
  document.getElementById("modal").style.display = "none";
}

function limpar() {
  document.getElementById("id").value = "";
  document.getElementById("nome").value = "";
  document.getElementById("cnpj").value = "";
  document.getElementById("email").value = "";
  document.getElementById("telefone").value = "";
  document.getElementById("endereco").value = "";
  document.getElementById("status").value = "ativo";
}

function salvar() {
  const id = document.getElementById("id").value;
  const nome = document.getElementById("nome").value;
  const cnpj = document.getElementById("cnpj").value;
  const email = document.getElementById("email").value;

  if (!nome || !cnpj || !email) {
    alert("Preencha os campos obrigatórios!");
    return;
  }

  const dados = {
    nome,
    cnpj,
    email,
    telefone: document.getElementById("telefone").value,
    endereco: document.getElementById("endereco").value,
    status: document.getElementById("status").value
  };

  if (id === "") {
    empresas.push(dados);
  } else {
    empresas[id] = dados;
  }

  salvarLocal();
  fecharModal();
  render();
}

function editar(index) {
  const e = empresas[index];
  abrirModal();

  document.getElementById("tituloModal").innerText = "Editar Empresa";
  document.getElementById("id").value = index;
  document.getElementById("nome").value = e.nome;
  document.getElementById("cnpj").value = e.cnpj;
  document.getElementById("email").value = e.email;
  document.getElementById("telefone").value = e.telefone;
  document.getElementById("endereco").value = e.endereco;
  document.getElementById("status").value = e.status;
}

function visualizar(index) {
  const e = empresas[index];
  alert(`
Nome: ${e.nome}
CNPJ: ${e.cnpj}
Email: ${e.email}
Telefone: ${e.telefone}
Endereço: ${e.endereco}
Status: ${e.status}
  `);
}

function excluir(index) {
  if (confirm("Deseja excluir/inativar?")) {
    empresas[index].status = "inativo";
    salvarLocal();
    render();
  }
}

function filtrar() {
  const busca = document.getElementById("busca").value.toLowerCase();
  const status = document.getElementById("filtroStatus").value;

  const tabela = document.getElementById("tabela");
  tabela.innerHTML = "";

  empresas.forEach((empresa, index) => {
    if (
      (empresa.nome.toLowerCase().includes(busca) ||
       empresa.cnpj.includes(busca)) &&
      (status === "" || empresa.status === status)
    ) {
      tabela.innerHTML += `
        <tr>
          <td>${empresa.nome}</td>
          <td>${empresa.cnpj}</td>
          <td>${empresa.email}</td>
          <td>${empresa.status}</td>
          <td>
            <button onclick="editar(${index})">Editar</button>
            <button onclick="visualizar(${index})">Ver</button>
            <button onclick="excluir(${index})">Excluir</button>
          </td>
        </tr>
      `;
    }
  });
}

render();