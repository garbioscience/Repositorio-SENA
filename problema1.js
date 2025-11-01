const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer.trim());
    });
  });
}

async function askPositiveNumber(prompt) {
  while (true) {
    const value = await ask(prompt);
    const number = Number(value);
    if (!Number.isNaN(number) && number > 0) {
      return number;
    }
    console.log('Por favor ingrese un número válido mayor que 0.');
  }
}

async function main() {
  console.log('Calculadora de área y perímetro');
  console.log('1. Triángulo (requiere lados a, b, c y altura h respecto a b)');
  console.log('2. Rectángulo (requiere base b y altura a)');
  console.log('3. Cuadrado (requiere lado a)');
  console.log('4. Círculo (requiere radio r)');

  const figureOption = await ask('Seleccione la figura (1-4): ');

  if (!['1', '2', '3', '4'].includes(figureOption)) {
    console.log('Opción no válida.');
    rl.close();
    return;
  }

  const measureOption = await ask('¿Desea calcular el área (A) o el perímetro (P)? ');
  const option = measureOption.toUpperCase();

  switch (figureOption) {
    case '1': {
      const a = await askPositiveNumber('Ingrese el valor de a: ');
      const b = await askPositiveNumber('Ingrese el valor de b: ');
      const c = await askPositiveNumber('Ingrese el valor de c: ');
      if (option === 'A') {
        const h = await askPositiveNumber('Ingrese la altura h correspondiente a la base b: ');
        const area = (b * h) / 2;
        console.log(`Área del triángulo: ${area.toFixed(2)}`);
      } else if (option === 'P') {
        const perimeter = a + b + c;
        console.log(`Perímetro del triángulo: ${perimeter.toFixed(2)}`);
      } else {
        console.log('Opción de cálculo no válida.');
      }
      break;
    }
    case '2': {
      const b = await askPositiveNumber('Ingrese la base b: ');
      const a = await askPositiveNumber('Ingrese la altura a: ');
      if (option === 'A') {
        const area = b * a;
        console.log(`Área del rectángulo: ${area.toFixed(2)}`);
      } else if (option === 'P') {
        const perimeter = 2 * (b + a);
        console.log(`Perímetro del rectángulo: ${perimeter.toFixed(2)}`);
      } else {
        console.log('Opción de cálculo no válida.');
      }
      break;
    }
    case '3': {
      const a = await askPositiveNumber('Ingrese el valor del lado a: ');
      if (option === 'A') {
        const area = a ** 2;
        console.log(`Área del cuadrado: ${area.toFixed(2)}`);
      } else if (option === 'P') {
        const perimeter = 4 * a;
        console.log(`Perímetro del cuadrado: ${perimeter.toFixed(2)}`);
      } else {
        console.log('Opción de cálculo no válida.');
      }
      break;
    }
    case '4': {
      const r = await askPositiveNumber('Ingrese el radio r: ');
      if (option === 'A') {
        const area = Math.PI * r ** 2;
        console.log(`Área del círculo: ${area.toFixed(2)}`);
      } else if (option === 'P') {
        const perimeter = 2 * Math.PI * r;
        console.log(`Perímetro de la circunferencia: ${perimeter.toFixed(2)}`);
      } else {
        console.log('Opción de cálculo no válida.');
      }
      break;
    }
    default:
      console.log('Opción no válida.');
  }

  rl.close();
}

main().catch((error) => {
  console.error('Ocurrió un error:', error.message);
  rl.close();
});
