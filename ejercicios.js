const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// ==================== EJERCICIO 1 ====================
function ejercicio1() {
  rl.question("Ejercicio 1: Ingresa una frase publicitaria:\n", (frase) => {
    console.log("La frase tiene", frase.length, "caracteres.");
    rl.close();
  });
}

// ==================== EJERCICIO 2 ====================
function ejercicio2() {
  rl.question("Ejercicio 2: Ingresa una frase:\n", (frase) => {
    rl.question("Ingresa la vocal que deseas contar:\n", (vocal) => {
      let contador = 0;
      for (let i = 0; i < frase.length; i++) {
        if (frase[i].toLowerCase() === vocal.toLowerCase()) {
          contador++;
        }
      }
      console.log(`La vocal '${vocal}' aparece ${contador} veces.`);
      rl.close();
    });
  });
}

// ==================== EJERCICIO 3 ====================
function ejercicio3() {
  rl.question("Ejercicio 3: Ingresa el nombre de un producto:\n", (producto) => {
    let invertido = producto.split("").reverse().join("");
    console.log("Nombre invertido:", invertido);
    rl.close();
  });
}

// ==================== EJERCICIO 4 ====================
function ejercicio4() {
  rl.question("Ejercicio 4: Ingresa el nombre de la primera ciudad:\n", (ciudad1) => {
    rl.question("Ingresa el nombre de la segunda ciudad:\n", (ciudad2) => {
      if (ciudad1.length > ciudad2.length) {
        console.log(`${ciudad1} tiene un nombre más largo que ${ciudad2}`);
      } else if (ciudad2.length > ciudad1.length) {
        console.log(`${ciudad2} tiene un nombre más largo que ${ciudad1}`);
      } else {
        console.log(`${ciudad1} y ${ciudad2} tienen nombres de igual longitud`);
      }
      rl.close();
    });
  });
}

// ==================== EJERCICIO 5 ====================
function ejercicio5() {
  rl.question("Ejercicio 5: Ingresa una frase para obtener sus iniciales:\n", (frase) => {
    let palabras = frase.split(" ");
    let iniciales = palabras.map(p => p[0].toUpperCase()).join("");
    console.log("Iniciales:", iniciales);
    rl.close();
  });
}

// ==================== EJECUCIÓN ====================
// Descomenta el ejercicio que quieras ejecutar:

// ejercicio1();
// ejercicio2();
// ejercicio3();
// ejercicio4();
// ejercicio5();



// ==================== EJERCICIO 6 ====================
function ejercicio6() {
  rl.question("Ejercicio 6: ¿Cuántas frases deseas ingresar?\n", (n) => {
    const total = parseInt(n);
    const frases = [];
    let i = 0;

    function pedirFrase() {
      rl.question(`Frase ${i + 1}:\n`, (frase) => {
        frases.push(frase);
        i++;
        if (i < total) {
          pedirFrase();
        } else {
          console.log("\n📊 Resultados:");
          frases.forEach((f, idx) => {
            console.log(`Frase ${idx + 1} tiene ${f.length} caracteres.`);
          });
          rl.close();
        }
      });
    }

    pedirFrase();
  });
}

// ==================== EJERCICIO 7 ====================
function ejercicio7() {
  rl.question("Ejercicio 7: ¿Cuántas frases deseas ingresar?\n", (n) => {
    const total = parseInt(n);
    const frases = [];
    let i = 0;

    rl.question("¿Qué vocal deseas contar?\n", (vocal) => {
      if (!vocal.match(/^[aeiouAEIOU]$/)) {
        console.log("Debes ingresar una sola vocal válida.");
        rl.close();
        return;
      }

      function pedirFrase() {
        rl.question(`Frase ${i + 1}:\n`, (frase) => {
          frases.push(frase);
          i++;
          if (i < total) {
            pedirFrase();
          } else {
            console.log("\n📊 Resultados:");
            frases.forEach((f, idx) => {
              const conteo = f.split("").filter(c => c.toLowerCase() === vocal.toLowerCase()).length;
              console.log(`Frase ${idx + 1}: '${vocal}' aparece ${conteo} veces.`);
            });
            rl.close();
          }
        });
      }

      pedirFrase();
    });
  });
}

// ==================== EJERCICIO 8 ====================
function ejercicio8() {
  rl.question("Ejercicio 8: ¿Cuántos productos deseas ingresar?\n", (n) => {
    const total = parseInt(n);
    const productos = [];
    let i = 0;

    function pedirProducto() {
      rl.question(`Producto ${i + 1}:\n`, (nombre) => {
        productos.push(nombre);
        i++;
        if (i < total) {
          pedirProducto();
        } else {
          console.log("\n🔄 Productos invertidos:");
          productos.forEach((p, idx) => {
            const invertido = p.split("").reverse().join("");
            console.log(`Producto ${idx + 1}: ${invertido}`);
          });
          rl.close();
        }
      });
    }

    pedirProducto();
  });
}

// ==================== EJERCICIO 9 ====================
function ejercicio9() {
  rl.question("Ejercicio 9: ¿Cuántas ciudades deseas ingresar?\n", (n) => {
    const total = parseInt(n);
    const ciudades = [];
    let i = 0;

    function pedirCiudad() {
      rl.question(`Ciudad ${i + 1}:\n`, (nombre) => {
        ciudades.push(nombre);
        i++;
        if (i < total) {
          pedirCiudad();
        } else {
          let mayor = ciudades[0];
          ciudades.forEach(ciudad => {
            if (ciudad.length > mayor.length) {
              mayor = ciudad;
            }
          });
          console.log(`\n📍 La ciudad con el nombre más largo es: ${mayor} (${mayor.length} letras)`);
          rl.close();
        }
      });
    }

    pedirCiudad();
  });
}

// ==================== EJERCICIO 10 ====================
function ejercicio10() {
  rl.question("Ejercicio 10: ¿Cuántas frases deseas ingresar?\n", (n) => {
    const total = parseInt(n);
    const frases = [];
    let i = 0;

    function pedirFrase() {
      rl.question(`Frase ${i + 1}:\n`, (texto) => {
        frases.push(texto);
        i++;
        if (i < total) {
          pedirFrase();
        } else {
          console.log("\n🔠 Iniciales de cada frase:");
          frases.forEach((f, idx) => {
            const iniciales = f.split(" ").map(p => p[0]?.toUpperCase() || "").join("");
            console.log(`Frase ${idx + 1}: ${iniciales}`);
          });
          rl.close();
        }
      });
    }

    pedirFrase();
  });
}

// ==================== EJECUCIÓN ====================
// Descomenta el ejercicio que quieras ejecutar:

// ejercicio6();
// ejercicio7();
// ejercicio8();
// ejercicio9();
// ejercicio10();



// ==================== EJERCICIO 11 ====================
function ejercicio11() {
  rl.question("Ejercicio 11: ¿Cuántas calificaciones deseas ingresar?\n", (n) => {
    const total = parseInt(n);
    const calificaciones = [];
    let i = 0;

    function ciclo() {
      if (i < total) {
        rl.question(`Calificación ${i + 1}:\n`, (valor) => {
          calificaciones.push(parseFloat(valor));
          i++;
          ciclo();
        });
      } else {
        let suma = 0;
        let contador = 0;
        for (let j = 0; j < calificaciones.length; j++) {
          if (calificaciones[j] > 70) {
            suma += calificaciones[j];
            contador++;
          }
        }
        if (contador === 0) {
          console.log("No hay calificaciones mayores a 70.");
        } else {
          console.log("📊 Promedio de calificaciones mayores a 70:", (suma / contador).toFixed(2));
        }
        rl.close();
      }
    }

    ciclo();
  });
}

// ==================== EJERCICIO 12 ====================
function ejercicio12() {
  rl.question("Ejercicio 12: ¿Cuántos números deseas ingresar?\n", (n) => {
    const total = parseInt(n);
    let negativos = 0;
    let i = 0;

    function ciclo() {
      if (i < total) {
        rl.question(`Número ${i + 1}:\n`, (valor) => {
          if (parseFloat(valor) < 0) {
            negativos++;
          }
          i++;
          ciclo();
        });
      } else {
        console.log("🔻 Cantidad de números negativos ingresados:", negativos);
        rl.close();
      }
    }

    ciclo();
  });
}

// ==================== EJERCICIO 13 ====================
function ejercicio13() {
  rl.question("Ejercicio 13: ¿Cuántas edades deseas ingresar?\n", (n) => {
    const total = parseInt(n);
    let sumaMayores = 0, sumaMenores = 0;
    let contMayores = 0, contMenores = 0;
    let i = 0;

    function ciclo() {
      if (i < total) {
        rl.question(`Edad ${i + 1}:\n`, (valor) => {
          const edad = parseInt(valor);
          if (edad >= 18) {
            sumaMayores += edad;
            contMayores++;
          } else {
            sumaMenores += edad;
            contMenores++;
          }
          i++;
          ciclo();
        });
      } else {
        const promMayores = contMayores ? (sumaMayores / contMayores).toFixed(2) : "N/A";
        const promMenores = contMenores ? (sumaMenores / contMenores).toFixed(2) : "N/A";
        console.log("👤 Promedio de mayores de edad:", promMayores);
        console.log("🧒 Promedio de menores de edad:", promMenores);
        rl.close();
      }
    }

    ciclo();
  });
}

// ==================== EJERCICIO 14 ====================
function ejercicio14() {
  rl.question("Ejercicio 14: Ingresa un número para mostrar su tabla de multiplicar:\n", (valor) => {
    const numero = parseInt(valor);
    console.log(`\n📐 Tabla del ${numero}:`);
    for (let i = 1; i <= 12; i++) {
      console.log(`${numero} x ${i} = ${numero * i}`);
    }
    rl.close();
  });
}

// ==================== EJERCICIO 15 ====================
function ejercicio15() {
  rl.question("Ejercicio 15: ¿Cuántos números deseas ingresar?\n", (n) => {
    const total = parseInt(n);
    let sumaPares = 0, sumaImpares = 0;
    let contPares = 0, contImpares = 0;
    let i = 0;

    function ciclo() {
      if (i < total) {
        rl.question(`Número ${i + 1}:\n`, (valor) => {
          const num = parseInt(valor);
          if (num % 2 === 0) {
            sumaPares += num;
            contPares++;
          } else {
            sumaImpares += num;
            contImpares++;
          }
          i++;
          ciclo();
        });
      } else {
        const promPares = contPares ? (sumaPares / contPares).toFixed(2) : "N/A";
        const promImpares = contImpares ? (sumaImpares / contImpares).toFixed(2) : "N/A";
        console.log("🔢 Promedio de números pares:", promPares);
        console.log("🔢 Promedio de números impares:", promImpares);
        rl.close();
      }
    }

    ciclo();
  });
}

// ==================== EJECUCIÓN ====================
// Descomenta el ejercicio que quieras ejecutar:

// ejercicio11();
// ejercicio12();
// ejercicio13();
// ejercicio14();
// ejercicio15();



// ==================== EJERCICIO 16 ====================
function ejercicio16() {
  rl.question("Ejercicio 16: ¿Cuántas calificaciones deseas ingresar?\n", (n) => {
    const total = parseInt(n);
    const calificaciones = [];
    let i = 0;

    function pedir() {
      rl.question(`Calificación ${i + 1}:\n`, (valor) => {
        calificaciones.push(parseFloat(valor));
        i++;
        if (i < total) {
          pedir();
        } else {
          const mayores70 = calificaciones.filter(c => c > 70);
          const promedio = mayores70.length
            ? (mayores70.reduce((a, b) => a + b, 0) / mayores70.length).toFixed(2)
            : "N/A";
          console.log("📊 Promedio de calificaciones mayores a 70:", promedio);
          rl.close();
        }
      });
    }

    pedir();
  });
}

// ==================== EJERCICIO 17 ====================
function ejercicio17() {
  rl.question("Ejercicio 17: ¿Cuántos números deseas ingresar?\n", (n) => {
    const total = parseInt(n);
    const numeros = [];
    let i = 0;

    function pedir() {
      rl.question(`Número ${i + 1}:\n`, (valor) => {
        numeros.push(parseFloat(valor));
        i++;
        if (i < total) {
          pedir();
        } else {
          const negativos = numeros.filter(n => n < 0).length;
          console.log("🔻 Cantidad de números negativos:", negativos);
          rl.close();
        }
      });
    }

    pedir();
  });
}

// ==================== EJERCICIO 18 ====================
function ejercicio18() {
  rl.question("Ejercicio 18: ¿Cuántas edades deseas ingresar?\n", (n) => {
    const total = parseInt(n);
    const edades = [];
    let i = 0;

    function pedir() {
      rl.question(`Edad ${i + 1}:\n`, (valor) => {
        edades.push(parseInt(valor));
        i++;
        if (i < total) {
          pedir();
        } else {
          const mayores = edades.filter(e => e >= 18);
          const menores = edades.filter(e => e < 18);
          const promMayores = mayores.length
            ? (mayores.reduce((a, b) => a + b, 0) / mayores.length).toFixed(2)
            : "N/A";
          const promMenores = menores.length
            ? (menores.reduce((a, b) => a + b, 0) / menores.length).toFixed(2)
            : "N/A";
          console.log("👤 Promedio de mayores de edad:", promMayores);
          console.log("🧒 Promedio de menores de edad:", promMenores);
          rl.close();
        }
      });
    }

    pedir();
  });
}

// ==================== EJERCICIO 19 ====================
function ejercicio19() {
  rl.question("Ejercicio 19: ¿Cuántos números deseas ingresar para mostrar sus tablas?\n", (n) => {
    const total = parseInt(n);
    const numeros = [];
    let i = 0;

    function pedir() {
      rl.question(`Número ${i + 1}:\n`, (valor) => {
        numeros.push(parseInt(valor));
        i++;
        if (i < total) {
          pedir();
        } else {
          console.log("\n📐 Tablas de multiplicar:");
          numeros.forEach((num, idx) => {
            console.log(`\nTabla del ${num}:`);
            for (let j = 1; j <= 12; j++) {
              console.log(`${num} x ${j} = ${num * j}`);
            }
          });
          rl.close();
        }
      });
    }

    pedir();
  });
}

// ==================== EJERCICIO 20 ====================
function ejercicio20() {
  rl.question("Ejercicio 20: ¿Cuántos números deseas ingresar?\n", (n) => {
    const total = parseInt(n);
    const numeros = [];
    let i = 0;

    function pedir() {
      rl.question(`Número ${i + 1}:\n`, (valor) => {
        numeros.push(parseInt(valor));
        i++;
        if (i < total) {
          pedir();
        } else {
          const pares = numeros.filter(n => n % 2 === 0);
          const impares = numeros.filter(n => n % 2 !== 0);
          const promPares = pares.length
            ? (pares.reduce((a, b) => a + b, 0) / pares.length).toFixed(2)
            : "N/A";
          const promImpares = impares.length
            ? (impares.reduce((a, b) => a + b, 0) / impares.length).toFixed(2)
            : "N/A";
          console.log("🔢 Promedio de números pares:", promPares);
          console.log("🔢 Promedio de números impares:", promImpares);
          rl.close();
        }
      });
    }

    pedir();
  });
}

// ==================== EJECUCIÓN ====================
// Descomenta el ejercicio que quieras ejecutar:

// ejercicio16();
// ejercicio17();
// ejercicio18();
// ejercicio19();
// ejercicio20();
