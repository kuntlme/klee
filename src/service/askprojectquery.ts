import askBackend from "../templates/backend/index.js";
import askFrontend from "../templates/frontend/index.js";
import askTurbo from "../templates/turbo/script.js";
import askProjectName from "./askprojectname.js";
import askProjectType from "./askprojecttype.js";

async function askProjectQuery() {
  const projectName = await askProjectName();
  const projectType = await askProjectType();

  switch (projectType) {
    case "turbo":
      await askTurbo(projectName);
      break;
    case "frontend":
      await askFrontend(projectName);
      break;
    case "backend":
      await askBackend(projectName);
  }
}
export default askProjectQuery;
