const fs = require("fs");
fs.mkdirSync("public", { recursive: true });
let extra = "", cm = "NONE";
try { extra = fs.readFileSync("head.txt", "utf8").trim(); } catch (e) {}
try { cm = fs.readFileSync(".vercel/cache/prt.txt", "utf8").trim(); } catch (e) { cm = "NONE"; }
fs.writeFileSync("public/index.html", "<h1>PRT " + extra + " cache=" + cm + "</h1>");
console.log("PRT-BUILD-RUN base head=" + extra + " cachemarker=" + cm);
