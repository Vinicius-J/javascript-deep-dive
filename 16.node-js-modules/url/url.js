//* fornce utilitários para resolução e análise de URLs

const { URL, URLSearchParams } = require("url");

//* URL cria um objeto com informações úteis
const parsedUrl1 = new URL(
  "https://example.org:8080/p/a/t/h?query=string#hash",
);
console.log("hostname:", parsedUrl1.hostname);
console.log("pathname:", parsedUrl1.pathname);
console.log("get params:", parsedUrl1.searchParams.get("query"));
console.log(parsedUrl1);

//* new URLSearchParams(url) => utilizada para trabalhar com querystring de uma API
const parsedUrl2 = new URL("https://example.com/?name=Vinicius&age=24");
const params = new URLSearchParams(parsedUrl2.search);

//? pegar o valor de um parâmetro específico
console.log(params.get("name"));

//? adicionar um parâetro a URL
params.append("city", "Barbacena");

//? deletar um parâmetro
params.delete("age");
console.log(params.toString());

//* sempre valide e higienize URLs
function isValidHttpUrl(string) {
  try {
    const url = new URL(string);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch (err) {
    return false;
  }
}
console.log(isValidHttpUrl("https://example.com"));
console.log(isValidHttpUrl("ftp://example.com"));

//* como construir URLs com segurança
function createProfileUrl(domain, username) {
  return new URL(`/users/${encodeURIComponent(username)}`, domain).href;
}
console.log(createProfileUrl("https://example.com", "vinicius"));

//* tratamento de parâmetros de consulta
const url = new URL("https://example.com/search?q=node.js&lang=en");

console.log(url.searchParams.toString());
console.log(url.searchParams.get("q"));
console.log(url.searchParams.has("lang"));
url.searchParams.append("page", "2");
console.log(url.href);
