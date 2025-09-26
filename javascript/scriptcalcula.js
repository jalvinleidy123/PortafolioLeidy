const pantalla = document.getElementById("pantalla");
const botones = document.querySelectorAll(".uno, .dos, .masgrande");

let operacion = "";

botones.forEach(boton => {
  boton.addEventListener("click", () => {
    const valor = boton.textContent;

    if (valor === "AC") {
      operacion = "";
      pantalla.textContent = "0";
    } 
    else if (valor === "C") {
      operacion = operacion.slice(0, -1);
      pantalla.textContent = operacion || "0";
    }
    else if (valor === "=") {
      try {
        let resultado = operacion
          .replace(/×/g, "*")
          .replace(/÷/g, "/")
          .replace(/%/g, "/100");

        operacion = eval(resultado).toString();
        pantalla.textContent = operacion;
      } catch {
        pantalla.textContent = "Error";
        operacion = "";
      }
    }
    else {
      if (pantalla.textContent === "0" && valor !== ".") {
        operacion = valor;
      } else {
        operacion += valor;
      }
      pantalla.textContent = operacion;
    }
  });
});
