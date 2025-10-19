import { execa } from "execa";
import fs from "fs-extra";
import path from "path";
import { commonJsToPackage } from "../../../utils/packageEditor.js";
import { resolveProjectReferencePath } from "typescript";

async function createExpress() {
  console.log("🧩 Setting up Express");
  await execa("mkdir", ["my-express-app"]);
  process.chdir("my-express-app");
  await execa("npm", ["init", "-y"]);
  await execa("npm", ["install", "express"]);
  const packageJsonPath = path.join(process.cwd(), "package.json");
  await commonJsToPackage(packageJsonPath);
  await fs.writeFile(
    path.join(process.cwd(), "index.js"),
    `
const express = require("express");
let PORT = 8080;
const app = express();

app.get("/", (req, res) => {
  res.send("hello"); 
})

app.listen(PORT, () => {
  console.log("listening....");
})
`,
  );
}
export default createExpress;
