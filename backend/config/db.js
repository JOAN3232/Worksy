// Import mongoose
const mongoose = require("mongoose");

const buildDirectAtlasUri = (srvUri) => {
  if (!srvUri?.startsWith("mongodb+srv://")) {
    return null;
  }

  const withoutProtocol = srvUri.replace("mongodb+srv://", "");
  const credentialsEnd = withoutProtocol.indexOf("@");

  if (credentialsEnd === -1) {
    return null;
  }

  const credentials = withoutProtocol.slice(0, credentialsEnd);
  const pathStart = withoutProtocol.indexOf("/", credentialsEnd);
  const pathAndQuery = pathStart === -1 ? "" : withoutProtocol.slice(pathStart);
  const databaseAndQuery = pathAndQuery || "/worksyDB?retryWrites=true&w=majority";
  const separator = databaseAndQuery.includes("?") ? "&" : "?";
  const hosts = [
    "ac-ul5fwvp-shard-00-00.0fat0q1.mongodb.net:27017",
    "ac-ul5fwvp-shard-00-01.0fat0q1.mongodb.net:27017",
    "ac-ul5fwvp-shard-00-02.0fat0q1.mongodb.net:27017"
  ].join(",");

  return `mongodb://${credentials}@${hosts}${databaseAndQuery}${separator}ssl=true&replicaSet=atlas-nvfmx2-shard-0&authSource=admin`;
};

// Function to connect MongoDB
const connectDB = async () => {
  try {
    // Connect using connection string from .env
    const conn = await mongoose.connect(process.env.MONGO_URI);

    // Success message
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    const directAtlasUri = buildDirectAtlasUri(process.env.MONGO_URI);
    const isSrvDnsError = ["ESERVFAIL", "ENOTFOUND", "ETIMEOUT"].some((code) =>
      error.message.includes(code)
    );

    if (directAtlasUri && isSrvDnsError) {
      try {
        console.warn("MongoDB SRV lookup failed. Retrying with direct Atlas hosts...");
        const conn = await mongoose.connect(directAtlasUri);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        return;
      } catch (fallbackError) {
        console.error(`MongoDB direct connection error: ${fallbackError.message}`);
      }
    }

    // Error message if connection fails
    console.error(`MongoDB Error: ${error.message}`);

    // Stop app if DB fails
    process.exit(1);
  }
};

// Export function
module.exports = connectDB;
