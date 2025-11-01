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

async function askAge(index) {
  while (true) {
    const response = await ask(`Ingrese la edad de la persona ${index + 1}: `);
    const age = Number(response);
    if (!Number.isNaN(age) && age >= 1 && age <= 120 && Number.isInteger(age)) {
      return age;
    }
    console.log('Edad inválida. Debe ser un número entero entre 1 y 120.');
  }
}

async function main() {
  const ages = [];
  const totalPeople = 10;

  for (let i = 0; i < totalPeople; i += 1) {
    const age = await askAge(i);
    ages.push(age);
  }

  const menores = ages.filter((age) => age < 18).length;
  const mayores = ages.filter((age) => age >= 18).length;
  const adultosMayores = ages.filter((age) => age >= 60).length;
  const edadMinima = Math.min(...ages);
  const edadMaxima = Math.max(...ages);
  const promedio = ages.reduce((sum, age) => sum + age, 0) / ages.length;

  console.log('\nResultados:');
  console.log(`Personas menores de edad: ${menores}`);
  console.log(`Personas mayores de edad: ${mayores}`);
  console.log(`Adultos mayores (>= 60 años): ${adultosMayores}`);
  console.log(`Edad más baja: ${edadMinima}`);
  console.log(`Edad más alta: ${edadMaxima}`);
  console.log(`Promedio de edades: ${promedio.toFixed(2)}`);

  rl.close();
}

main().catch((error) => {
  console.error('Ocurrió un error:', error.message);
  rl.close();
});
