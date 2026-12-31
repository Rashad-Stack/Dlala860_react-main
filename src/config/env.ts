interface EnvConfig {
  apiUrl: string;
  streamIoApiKey: string;
  streamIoSecret: string;
  // firebaseApiKey: string;
  // firebaseAuthDomain: string;
  // firebaseProjectId: string;
  // firebaseStorageBucket: string;
  // firebaseMessagingSenderId: string;
  // firebaseAppId: string;
}

// Get environment variables directly
const VITE_API_URL = import.meta.env.VITE_API_URL;
const VITE_STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY;
const VITE_STREAM_SECRET = import.meta.env.VITE_STREAM_SECRET;
// const VITE_FIREBASE_API_KEY = import

// Validate required environment variables
const requiredEnvVars = {
  VITE_API_URL,
  VITE_STREAM_API_KEY,
  VITE_STREAM_SECRET,
};

// Check each environment variable
for (const [key, value] of Object.entries(requiredEnvVars)) {
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

const envConfig: EnvConfig = {
  apiUrl: VITE_API_URL!,
  streamIoApiKey: VITE_STREAM_API_KEY!,
  streamIoSecret: VITE_STREAM_SECRET!,
  // firebaseApiKey: VITE_FIREBASE_API_KEY!,
  // firebaseAuthDomain: VITE_FIREBASE_AUTH_DOMAIN!,
  // firebaseProjectId: VITE_FIREBASE_PROJECT_ID!,
  // firebaseStorageBucket: VITE_FIREBASE_STORAGE_BUCKET!,
  // firebaseMessagingSenderId: VITE_FIREBASE_MESSAGING_SENDER_ID!,
  // firebaseAppId: VITE_FIREBASE_APP_ID!,
};

//console.log("✅ All environment variables loaded successfully");

export const config = envConfig;
