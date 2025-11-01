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

function printPerson(person, index) {
  console.log(`\nPersona ${index + 1}:`);
  console.log(`Nombre: ${person.name}`);
  console.log(`Cédula: ${person.id}`);
  console.log(`Fecha de nacimiento: ${person.birthDate}`);
  console.log(`Correo electrónico: ${person.email}`);
  console.log(`Ciudad de residencia: ${person.cityResidence}`);
  console.log(`Ciudad de origen: ${person.cityOrigin}`);

  if (person.songs.length === 0) {
    console.log('Canciones favoritas: ninguna registrada.');
  } else {
    console.log('Canciones favoritas:');
    person.songs.forEach((song, songIndex) => {
      console.log(`  ${songIndex + 1}. "${song.title}" - ${song.artist}`);
    });
  }
}

async function askNonEmpty(prompt, validator) {
  while (true) {
    const value = await ask(prompt);
    if (value.length === 0) {
      console.log('Este campo no puede estar vacío.');
      continue;
    }
    if (validator && !validator(value)) {
      console.log('Valor inválido. Intente de nuevo.');
      continue;
    }
    return value;
  }
}

function isValidEmail(value) {
  return /^[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(value);
}

async function askSongs() {
  const songs = [];
  const maxSongs = 3;

  let count = 0;
  while (count < maxSongs) {
    const remaining = maxSongs - count;
    const shouldAdd = await ask(`¿Desea registrar una canción favorita? (${remaining} disponibles) (S/N): `);
    const normalized = shouldAdd.trim().toUpperCase();
    if (normalized === 'N') {
      break;
    }
    if (normalized !== 'S') {
      console.log('Respuesta no válida. Ingrese S para sí o N para no.');
      continue;
    }

    const title = await askNonEmpty('Título de la canción: ');
    const artist = await askNonEmpty('Artista: ');
    songs.push({ title, artist });
    count += 1;
  }

  return songs;
}

async function addPerson(people) {
  if (people.length >= 6) {
    console.log('Ya se registraron las 6 personas permitidas.');
    return;
  }

  console.log('\nRegistro de nueva persona');
  const name = await askNonEmpty('Nombre completo: ');
  const id = await askNonEmpty('Número de identificación: ');
  const birthDate = await askNonEmpty('Fecha de nacimiento (AAAA-MM-DD): ');
  const email = await askNonEmpty('Correo electrónico: ', isValidEmail);
  const cityResidence = await askNonEmpty('Ciudad de residencia: ');
  const cityOrigin = await askNonEmpty('Ciudad de origen: ');
  const songs = await askSongs();

  people.push({
    name,
    id,
    birthDate,
    email,
    cityResidence,
    cityOrigin,
    songs
  });

  console.log('Persona registrada correctamente.');
}

async function showPerson(people) {
  if (people.length === 0) {
    console.log('No hay personas registradas.');
    return;
  }

  const response = await ask('Ingrese la posición de la persona a consultar (1-6): ');
  const index = Number(response);
  if (!Number.isInteger(index) || index < 1 || index > people.length) {
    console.log('Posición inválida.');
    return;
  }

  const person = people[index - 1];
  printPerson(person, index - 1);
}

async function mainMenu() {
  const people = [];

  while (true) {
    console.log('\nMenú principal');
    console.log('1. Agregar persona');
    console.log('2. Mostrar información de una persona');
    console.log('3. Salir');

    const option = await ask('Seleccione una opción: ');

    if (option === '1') {
      await addPerson(people);
    } else if (option === '2') {
      await showPerson(people);
    } else if (option === '3') {
      console.log('Hasta pronto.');
      rl.close();
      break;
    } else {
      console.log('Opción no válida. Intente nuevamente.');
    }
  }
}

mainMenu().catch((error) => {
  console.error('Ocurrió un error:', error.message);
  rl.close();
});
