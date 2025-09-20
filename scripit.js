function calcular(operacao) {
    const num1 = document.getElementById("numero1").value;
    const num2 = document.getElementById("numero2").value;
    const resultadoDiv = document.getElementById("resultado");
    if (num1 === "" || num2 === "") {
      resultadoDiv.innerHTML = "<span class='erro'>Por favor, preencha os dois números.</span>";
      return;
    }
  
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    let resultado;
    if (isNaN(n1) || isNaN(n2)) {
      resultadoDiv.innerHTML = "<span class='erro'>Valores inválidos! Digite números válidos.</span>";
      return;
    }
    switch (operacao) {
      case "soma":
        resultado = n1 + n2;
        break;
      case "subtracao":
        resultado = n1 - n2;
        break;
      case "multiplicacao":
        resultado = n1 * n2;
        break;
      case "divisao":
        if (n2 === 0) {
          resultadoDiv.innerHTML = "<span class='erro'>Erro: divisão por zero não é permitida.</span>";
          return;
        }
        resultado = n1 / n2;
        break;
      case "potencia":
        resultado = Math.pow(n1, n2);
        break;
      case "resto":
        if (n2 === 0) {
          resultadoDiv.innerHTML = "<span class='erro'>Erro: divisão por zero não é permitida.</span>";
          return;
        }
        resultado = n1 % n2;
        break;
    }
    resultadoDiv.innerHTML = `Resultado: ${resultado}`;