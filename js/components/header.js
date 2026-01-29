function inyectHeader() {
  let footer = `
    <div id="icoNavIpn"></div>
      <div class="titleNavIpnContainer">
        <p class="titleNavIpn white-text">Recurso Didáctico Digital</p>
        <p class="white-text" style="font-weight: 600; text-align: center;">Formulación y evaluación de proyectos informáticos</p>
      </div>
    <div id="icoNavEscom"></div>
    `;
  let footerListener = document.getElementById('nav-superior');
  footerListener.innerHTML = footer;
}

inyectHeader();