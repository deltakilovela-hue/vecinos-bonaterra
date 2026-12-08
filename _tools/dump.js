// Lee data/catalogo.js y lo imprime como JSON para _tools/build.py
const fs = require("fs"), vm = require("vm"), path = require("path");
const code = fs.readFileSync(path.join(__dirname, "..", "data", "catalogo.js"), "utf8");
const ctx = vm.createContext({});
const out = vm.runInContext(code + ";({CATEGORIAS, NEGOCIOS, CATALOGOS})", ctx);
process.stdout.write(JSON.stringify(out));
