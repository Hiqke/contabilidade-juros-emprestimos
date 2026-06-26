function formatReal(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function updateRateLabel(value) {
  const rateInput = document.getElementById('rate');
  rateInput.value = value;
  document.getElementById('rateValue').textContent = `Valor selecionado: ${value}%`;
}

function calcularJuros() {
  const principal = parseFloat(document.getElementById('principal').value) || 0;
  const rate = parseFloat(document.getElementById('rate').value) / 100 || 0;
  const dias = parseInt(document.getElementById('periods').value, 10) || 10;

  // juros aplicados por dia: juros totais = principal * taxa_diaria * dias
  const jurosPorDia = principal * rate;
  const juros = jurosPorDia * dias;
  const valorTotal = principal + juros;
  const percentValue = (rate * 100).toFixed(2);

  const lancamento = `
    <strong>Resumo rápido</strong>
    <p>Taxa diária: <strong>${percentValue}% ao dia</strong></p>
    <p>Valor emprestado: <strong>${formatReal(principal)}</strong></p>
    <p>Juros por dia: <strong>${formatReal(jurosPorDia)}</strong></p>
    <p>Juros totais (${dias} dias): <strong>${formatReal(juros)}</strong></p>
    <p>Total a pagar: <strong>${formatReal(valorTotal)}</strong></p>
    <hr>
    <p>Use este resultado para fechar a negociação.</p>
  `;

  const result = document.getElementById('result');
  result.innerHTML = lancamento;
  result.style.display = 'block';
}
