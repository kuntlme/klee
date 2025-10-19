import askFrontentFramework from "../../service/askfrontentframework.js";
import createNext from "./next/script.js";
import createVite from "./vite/script.js";

async function askFrontend(projectName: string) {
  const framework = await askFrontentFramework();

  switch (framework) {
    case "vite":
      await createVite(projectName);
      break;
    case "next":
      await createNext(projectName);
  }
}
export default askFrontend;
