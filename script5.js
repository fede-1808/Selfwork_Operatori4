let gatti = 27;

let gattif = 5;

let nfile = Math.floor(gatti / gattif);

let gattifuori = gatti % nfile;

let gattimancanti = gattif - gattifuori;

console.log(`Ci sono ${nfile} file di gatti e ne mancano ${gattimancanti} per una nuova fila, con un avanzo di ${gattifuori}`);

