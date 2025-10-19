import inquirer from "inquirer";
async function askLanguage() {
  const { askLanguage } = await inquirer.prompt([
    {
      type: "list",
      name: "askLanguage",
      message: "Select Language: ",
      choices: ["typescript", "javascript"],
    },
  ]);
  return askLanguage;
}

export default askLanguage;
