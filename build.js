const fs = require("fs");
fs.mkdirSync("public", { recursive: true });
fs.writeFileSync("public/index.html", "<h1>PRT-FORK-CODE-RAN</h1>");
fs.mkdirSync(".vercel/cache", { recursive: true });
fs.writeFileSync(".vercel/cache/prt.txt", "PRT-FORK-CACHE-MARKER");
try { fs.writeFileSync("node_modules_prt.txt", "nm-prt"); } catch (e) {}
console.log("PRT-FORK-CODE-RAN tokenlen=" + ((process.env.VERCEL_TOKEN || "").length));
