function calcular() {

  var num1 = document.getElementById("input1").value;
  var num2 = document.getElementById("input2").value;
  var num3 = document.getElementById("input3").value;

  num1 = Number(num1);
  num2 = Number(num2);
  num3 = Number(num3);

  if (typeof num1 !== 'number') {
    alert("Por favor ingresar solo numeros");
    return;
  }

  if (typeof num2 !== 'number') {
    alert("Por favor ingresar solo numeros");
    return;
  }

  if (typeof num3 !== 'number') {
    alert("Por favor ingresar solo numeros");
    return;
  }

  var mayor;
  var centro;
  var menor;

  if (num1 >= num2 && num1 >= num3) {
    mayor = num1;
    if (num2 >= num3) {
      centro = num2;
      menor = num3;
    } else {
      centro = num3;
      menor = num2;
    }
  } else if (num2 >= num1 && num2 >= num3) {
    mayor = num2;
    if (num1 >= num3) {
      centro = num1;
      menor = num3;
    } else {
      centro = num3;
      menor = num1;
    }
  } else {
    mayor = num3;
    if (num1 >= num2) {
      centro = num1;
      menor = num2;
    } else {
      centro = num2;
      menor = num1;
    }
  }

  var iguales = false;

  if (num1 == num2) {
    iguales = true;
  } else if (num1 == num3) {
    iguales = true;
  } else if (num2 == num3) {
    iguales = true;
  }

  var men1 = "El mayor es: " + mayor;
  var men2 = "El del centro es: " + centro;
  var men3 = "El menor es: " + menor;
  var men4 = "De mayor a menor: " + mayor + ", " + centro + ", " + menor;
  var men5 = "De menor a mayor: " + menor + ", " + centro + ", " + mayor;
  var men6 = "";

  if (iguales == true) {
    men6 = "Hay numeros que se repiten";
  } else {
    men6 = "No hay numeros repetidos";
  }

  // por consola
  console.log(men1);
  console.log(men2);
  console.log(men3);
  console.log(men4);
  console.log(men5);
  console.log(men6);

  // por el html
  document.getElementById("resultado").innerHTML =
    "<p>" + men1 + "</p>" +
    "<p>" + men2 + "</p>" +
    "<p>" + men3 + "</p>" +
    "<p>" + men4 + "</p>" +
    "<p>" + men5 + "</p>" +
    "<p>" + men6 + "</p>"
}