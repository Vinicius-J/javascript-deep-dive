//* módulo utilizado para manipular e transformar caminhos de arquivos em diferentes sistemas operacionais

const path = require("path");

//* path.basename(filePath, suffix) => retorna a última parte de um caminho
const filename = path.basename("/users/docs/file.txt");
console.log(filename);

//? Obs.: é possível retirar a extensão do arquivo passando no último parâmetro
const filenameWithoutExt = path.basename("/users/docs/file.txt", ".txt");
console.log(filenameWithoutExt);

//* __dirname => caminho completo até o diretório do arquivo de execução do script
console.log("__dirname:", __dirname);

//* __filename => caminho completo até o arquivo de execução do script
console.log("__filename:", __filename);

//? criar um caminho relativo para um arquivo
const configPath = path.join(__dirname, "config", "app-config.json");
console.log("Config file path:", configPath);

//* path.extname() => retorna a extensão do arquivo logo após o ÚLTIMO .
const extension = path.extname("file.txt");
console.log(extension);

//* path.join() => une todos os argumentos passados e forma um caminho resultante
const fullPath = path.join(__dirname, "users", "docs", "user1.txt");
console.log(fullPath);

//* path.resolve() => transforma os arqumentos passados em um caminho absoluto, caso não seja passado a base do caminho absoluto, ele utiliza o process.cwd() como base
console.log(__dirname);
console.log(process.cwd());
console.log(path.resolve("file.txt"));

//* path.parse() => retorna um objeto com as informações sobre o caminho
const pathInfo = path.parse(__dirname);
console.log(pathInfo);

//* path.format() => retorna uma string de caminho com base em um objeto, oposto de path.parse()
const pathString = path.format({
  dir: "/users/docs",
  base: "user1.txt",
});
console.log(pathString);

//? um exemplo mais completo de possíveis formas de criar
const pathString2 = path.format({
  root: "/",
  dir: "/users/docs",
  name: "user1",
  ext: ".txt",
});
console.log(pathString2);

//? utilizando o path.parse() para criar um novo caminho com path.format()
const parsedPath = path.parse(__filename);
parsedPath.base = "new-file.md";
const newPath = path.format(parsedPath);
console.log(newPath);

//* path.normalize() => serve para normalizar um caminho removendo separadores redundantes
console.log(path.normalize("/users//docs////file.txt"));

//* path.relative() => retorna o caminho relativo entre o primeiro caminho para o segundo, caso estejam no mesmo caminho, retorna uma string vazia
console.log(path.relative("/users/docs/file.txt", "/users/images/photo.jpg"));

//* path.isAbsolute() => retorna um booleano com base se o caminho é ou não absoluto
console.log(path.isAbsolute("/users/docs"));
console.log(path.isAbsolute("users/docs"));

//* path.sep => retorna o separador de caminho específico da plataforma
console.log(path.sep);

//* path.delimiter => retorna o delimitador de caminho específico da plataforma
console.log(path.delimiter);
