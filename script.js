document.getElementById("cvForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const experiencia = document.getElementById("experiencia").value;
  const habilidades = document.getElementById("habilidades").value;

  const resultado = `
    <h2>Currículo de ${nome}</h2>
    <h3>Experiência Profissional</h3>
    <p>${experiencia}</p>
    <h3>Habilidades</h3>
    <p>${habilidades}</p>
  `;

  document.getElementById("resultado").innerHTML = resultado;
});
