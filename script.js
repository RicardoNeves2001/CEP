async function buscarCep(cep) {
  try {
    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    if(!res.ok) throw new Error("Erro na requisição");
    const dados = await res.json();
    if(dados.erro) throw new Error("CEP não encontrado");
    return dados;
  } catch(err) {
    alert("Erro: " + err.message);
    return null;
  }
  
}
function adicionarCard(dados) {
  const container = document.getElementById("cep-container");
  const div = document.createElement("div");
  div.className = "cep-card";
  div.innerHTML = `
    <h3>CEP: ${dados.cep}</h3>
    <p>Logradouro: ${dados.logradouro || "-"}</p>
    <p>Bairro: ${dados.bairro || "-"}</p>
    <p>Cidade: ${dados.localidade}</p>
    <p>UF: ${dados.uf}</p>
  `;
  container.appendChild(div);
}

document.getElementById("btn-buscar").addEventListener("click", async () => {
  const input = document.getElementById("cep-input");
  const cep = input.value.trim();
  if(cep.length === 0){
    alert("Digite um CEP válido");
    return;
  }
  const dados = await buscarCep(cep);
  if(dados) adicionarCard(dados);
  input.value = "";
  input.focus();
});