document.getElementById("calcularBtn").addEventListener("click", () => {
  const R = parseFloat(document.getElementById("resistencia").value);
  const V = parseFloat(document.getElementById("tensao").value);
  const I = parseFloat(document.getElementById("corrente").value);
  const resultado = document.getElementById("resultado");

  if (!isNaN(R) && !isNaN(V)) {
    const corrente = V / R;
    resultado.textContent = `Corrente (I) = ${corrente.toFixed(2)} A`;
  } else if (!isNaN(V) && !isNaN(I)) {
    const resistencia = V / I;
    resultado.textContent = `Resistência (R) = ${resistencia.toFixed(2)} Ω`;
  } else if (!isNaN(R) && !isNaN(I)) {
    const tensao = R * I;
    resultado.textContent = `Tensão (V) = ${tensao.toFixed(2)} V`;
  } else {
    resultado.textContent = "Preencha dois valores para calcular o terceiro.";
  }
});