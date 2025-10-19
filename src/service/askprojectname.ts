import inquirer from "inquirer";

async function askProjectName(): Promise<string> {
  const { projectName } = await inquirer.prompt([
    {
      type: "input",
      name: "projectName",
      message: "Enter The Project Name: ",
    },
  ]);
  return projectName;
}

export default askProjectName;
