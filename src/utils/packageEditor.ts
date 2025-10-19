import fs from "fs-extra";
export async function commonJsToPackage(path: any) {
  const packageJsonPath = path;
  const packageJsonContent = JSON.parse(
    fs.readFileSync(packageJsonPath, "utf-8"),
  );

  //add dev script
  packageJsonContent.scripts = packageJsonContent.scripts || {};
  packageJsonContent.scripts.dev = "node index.js";

  // write the updated file back
  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJsonContent));
}
