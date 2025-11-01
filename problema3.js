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

async function fillAscendingArray(size, name) {
  const array = [];
  for (let i = 0; i < size; i += 1) {
    while (true) {
      const response = await ask(`Ingrese el elemento ${i + 1} del ${name}: `);
      const value = Number(response);
      if (Number.isInteger(value)) {
        if (i === 0 || value >= array[i - 1]) {
          array.push(value);
          break;
        }
        console.log('El número debe ser mayor o igual que el anterior para mantener el orden ascendente.');
      } else {
        console.log('Ingrese un número entero válido.');
      }
    }
  }
  return array;
}

function mergeAscendingArrays(array1, array2) {
  const result = [];
  let i = 0;
  let j = 0;

  while (i < array1.length && j < array2.length) {
    if (array1[i] <= array2[j]) {
      result.push(array1[i]);
      i += 1;
    } else {
      result.push(array2[j]);
      j += 1;
    }
  }

  while (i < array1.length) {
    result.push(array1[i]);
    i += 1;
  }

  while (j < array2.length) {
    result.push(array2[j]);
    j += 1;
  }

  return result;
}

async function main() {
  console.log('Mezcla de dos arreglos ordenados de 5 elementos cada uno');
  const firstArray = await fillAscendingArray(5, 'primer arreglo');
  const secondArray = await fillAscendingArray(5, 'segundo arreglo');

  const merged = mergeAscendingArrays(firstArray, secondArray);

  console.log('\nPrimer arreglo:', firstArray.join(' '));
  console.log('Segundo arreglo:', secondArray.join(' '));
  console.log('Arreglo mezclado ordenado:', merged.join(' '));

  rl.close();
}

main().catch((error) => {
  console.error('Ocurrió un error:', error.message);
  rl.close();
});
