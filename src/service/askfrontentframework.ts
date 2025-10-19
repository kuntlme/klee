import inquirer from "inquirer";

async function askFrontentFramework() {
  const { framework } = await inquirer.prompt([
    {
      type: "list",
      name: "framework",
      message: "Select The Framework: ",
      choices: ["vite", "next"],
    },
  ]);
  return framework;
}
export default askFrontentFramework;
