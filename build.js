const fs = require("fs");
fs.mkdirSync("public", { recursive: true });
let extra = "";
try { extra = fs.readFileSync("head.txt", "utf8").trim(); } catch (e) {}
fs.writeFileSync("public/index.html", "<h1>PRT " + extra + "</h1>");
console.log("PRT-BUILD-RUN base head=" + extra);
