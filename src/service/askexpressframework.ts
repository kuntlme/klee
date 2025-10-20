import inquirer from "inquirer";

async function askExpressFramework() {
  const { framework } = await inquirer.prompt([
    {
      type: "list",
      name: "framework",
      message: "Select Express Framework: ",
      choices: ["express + js", "express + ts"],
    },
  ]);
  return framework;
}
export default askExpressFramework;
