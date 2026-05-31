import mongoose from "mongoose";

const DEFAULT_DB_NAME = "smart_parking_management";

function hasDatabaseName(uri) {
  try {
    const parsed = new URL(uri);
    return parsed.pathname && parsed.pathname !== "/";
  } catch {
    return false;
  }
}

export async function connectDB() {
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/smart_parking_management";
  mongoose.set("strictQuery", true);
  await mongoose.connect(uri, {
    dbName: hasDatabaseName(uri) ? undefined : DEFAULT_DB_NAME,
    serverSelectionTimeoutMS: 5000
  });
  console.log(`MongoDB connected: ${mongoose.connection.name}`);
}

export function printMongoConnectionHelp(error) {
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/smart_parking_management";
  console.error("\nMongoDB connection failed.");
  console.error(`Tried: ${uri}`);
  console.error("\nStart MongoDB before running this command. Options:");
  console.error("  1. Docker: npm run mongo:up");
  console.error("  2. Local MongoDB service: start MongoDB Server, then retry");
  console.error("  3. Atlas: set MONGO_URI in server/.env to your MongoDB Atlas URI");
  console.error("\nOriginal error:");
  console.error(`  ${error.message}\n`);
}
