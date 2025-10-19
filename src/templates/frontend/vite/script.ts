import { execa } from "execa";
import askViteFramework from "../../../service/askviteframework.js";

interface CreateVite {
  projectName: string;
  framework: string;
}

async function askVite(projectName: string) {
  const framework = await askViteFramework();
  await createVite({ projectName, framework });
}

async function createVite({ projectName, framework }: CreateVite) {
  console.log(projectName + " " + " " + framework);
  console.log("⚙️  Setting up Vite project...");

  // Use npx for create-vite to avoid package manager conflicts
  const args = [
    "create-vite@latest",
    projectName,
    "--template",
    framework,
    "--",
    "--yes",
  ];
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
      setTimeout(() => {}, 100);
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
    console.log("✅ Vite project created successfully!");
  } catch (err) {
    console.log("❌ Failed to create Vite project:", err);
  }
}

export default askVite;
