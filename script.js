function buscarEndereco() {
  const cep = document.getElementById('cep').value.replace(/\D/g, ''); // Remove caracteres não numéricos
  const erroDiv = document.getElementById('erro');
  erroDiv.textContent = ""; // Limpa mensagens de erro

  if (cep.length !== 8) {
    erroDiv.textContent = "CEP inválido. Digite 8 números.";
    return;
  }

  fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .then(response => response.json())
    .then(dados => {
      if (dados.erro) {
        erroDiv.textContent = "CEP não encontrado. Verifique o número digitado.";
        limparCampos();
        return;
      }

      document.getElementById('rua').value = dados.logradouro;
      document.getElementById('bairro').value = dados.bairro;
      document.getElementById('cidade').value = dados.localidade;
      document.getElementById('estado').value = dados.uf;
    })
    .catch(() => {
      erroDiv.textContent = "Erro ao buscar o endereço. Tente novamente mais tarde.";
      limparCampos();
    });
}

function limparCampos() {
  document.getElementById('rua').value = '';
  document.getElementById('bairro').value = '';
  document.getElementById('cidade').value = '';
  document.getElementById('estado').value = '';
}