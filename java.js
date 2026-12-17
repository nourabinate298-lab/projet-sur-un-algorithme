const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('Entrez une phrase (se terminant par un point) : ', phrase => {
  let longueur = 0;
  let nbMots = 1;
  let nbVoyelles = 0;

  for (let i = 0; i < phrase.length; i++) {
    let c = phrase[i];
    longueur++;

    if (c === " ") {
      nbMots++;
    }

    if ("aeiouyAEIOUY".includes(c)) {
      nbVoyelles++;
    }
  }

  console.log(`Longueur : ${longueur}`);
  console.log(`Nombre de mots : ${nbMots}`);
  console.log(`Nombre de voyelles : ${nbVoyelles}`);

  readline.close();
});
