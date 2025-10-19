import { execa } from "execa";
import fs from "fs-extra";
import path from "path";

async function createMongo() {
  console.log("🧩 Setting up MongoDB with Mongoose...");
  await execa("npm", ["install", "mongoose"]);

  // setup app folder
  const apiPath = path.join(process.cwd(), "my-express-app");
  await fs.ensureDir(apiPath);

  // write file code
  await fs.writeFile(
    path.join(apiPath, "db.ts"),
    `
import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('DB Connection Error:', err);
    process.exit(1);
  }
};
`,
  );
}

export default createMongo;
