import inquirer from "inquirer";

async function askBackendFramework() {
  const { framework } = await inquirer.prompt([
    {
      type: "list",
      name: "framework",
      message: "Select Backend framework",
      choices: ["express", "hono"],
    },
  ]);
  return framework;
}
export default askBackendFramework;
