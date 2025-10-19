import { execa } from "execa";
import askPackageManeger from "../../service/askpackagemaneger.js";

interface CreateTurbo {
  projectName: string;
  packageManeger: string;
}

async function askTurbo(projectName: string) {
  const packageManeger = await askPackageManeger();
  await createTurbo({ projectName, packageManeger });
}

async function createTurbo({ projectName, packageManeger }: CreateTurbo) {
  console.log(projectName + " " + packageManeger);
  console.log("🧩 Setting up Turborepo...");

  // Use npx for create-turbo to avoid package manager conflicts
  const args = ["create-turbo@latest", projectName];
  console.log(args);
  const subProcess = execa("npx", args, {
    stdio: ["pipe", "pipe", "inherit"],
  });

  let accumulatedOutput = "";

  subProcess.stdout.on("data", (data: Buffer) => {
    const chunk = data.toString();
    accumulatedOutput += chunk;
    process.stdout?.write(chunk); // echo output

    // Automatically respond to prompts
    const lowerChunk = chunk.toLowerCase();

    // Package manager selection needs to be handled precisely
    if (lowerChunk.includes("which package manager")) {
      // Wait briefly before sending the response to ensure prompt is ready
      setTimeout(() => {
        if (packageManeger === "pnpm") {
          subProcess.stdin?.write("2\n"); // pnpm is usually option 2
        } else if (packageManeger === "npm") {
          subProcess.stdin?.write("1\n"); // npm is usually option 1
        } else {
          subProcess.stdin?.write(packageManeger + "\n");
        }
      }, 100);
    } else if (
      chunk.includes("apps/") ||
      chunk.includes("packages/") ||
      lowerChunk.includes("would you like to use") ||
      lowerChunk.includes("initialize a new git repository")
    ) {
      subProcess.stdin?.write("\n");
    }
  });

  try {
    await subProcess;
  } catch (err) {
    console.log(err);
  }
}

export default askTurbo;
