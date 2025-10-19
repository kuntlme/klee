import inquirer from "inquirer";

async function askViteFramework() {
  const { framework } = await inquirer.prompt([
    {
      type: "list",
      name: "framework",
      message: "Select framework: ",
      choices: ["react", "react-ts"],
    },
  ]);
  return framework;
}
export default askViteFramework;
