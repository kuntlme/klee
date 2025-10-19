import inquirer from "inquirer";
async function askPackageManeger(): Promise<string> {
  const { packageManeger } = await inquirer.prompt([
    {
      type: "list",
      name: "packageManeger",
      message: "Select Package Maneger: ",
      choices: ["npm", "pnpm"],
    },
  ]);
  return packageManeger;
}

export default askPackageManeger;
