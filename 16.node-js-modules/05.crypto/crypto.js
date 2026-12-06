//* Crypto é um módulo que fornece fncionalidades criptográficas
const crypto = require("crypto");

const hash1 = crypto
  .createHash("sha256") // cria o objeto hash
  .update("Hello, Node.js!") // atualiza o hash com os dados fornecidos
  .digest("hex"); // calcula o resumo e exibe no formato especificado
console.log("SHA-256 Hash", hash1);

//* algoritmos de hash comuns
const data = "Hello, World!";

//! não recomendado para aplicações críticas
const md5 = crypto.createHash("md5").update(data).digest("hex");
console.log("md5:", md5);

//! não recomendado para aplicações críticas
const sha1 = crypto.createHash("sha1").update(data).digest("hex");
console.log("sha1:", sha1);

const sha256 = crypto.createHash("sha256").update(data).digest("hex");
console.log("sha256:", sha256);

const sha512 = crypto.createHash("sha512").update(data).digest("hex");
console.log("sha512:", sha512);

//* como criptografar senhar corretamente em Node.js
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");

  const hash = crypto.scryptSync(password, salt, 64).toString("hex");

  return { salt, hash };
}

function verifyPassword(password, salt, hash) {
  const hashedPassword = crypto.scryptSync(password, salt, 64).toString("hex");
  return hashedPassword === hash;
}

const password = "mySecurePassword";

const { salt, hash } = hashPassword(password);
console.log("Salt:", salt);
console.log("Hash:", hash);

const isValid = verifyPassword(password, salt, hash);
console.log("Password valid:", isValid);

const isInvalid = verifyPassword("wrongPassword:", salt, hash);
console.log("Wrong password valid:", isInvalid);
