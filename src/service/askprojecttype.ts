import inquirer from "inquirer";

async function askProjectType() {
  const { projectType } = await inquirer.prompt([
    {
      type: "list",
      name: "projectType",
      message: "Which Type of Project You Want to Build",
      choices: ["turbo", "frontend", "backend"],
    },
  ]);
  return projectType;
}
export default askProjectType;
