import askBackendFramework from "../../service/askbackendframework.js";
import askExpress from "./express/script.js";
import askHono from "./hono/script.js";

async function askBackend(projectName: string) {
  const frameWork = await askBackendFramework();

  switch (frameWork) {
    case "express":
      await askExpress(projectName);
      break;
    case "hono":
      await askHono(projectName);
      break;
  }
}
export default askBackend;
