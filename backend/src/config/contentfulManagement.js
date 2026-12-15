
import { createClient } from "contentful-management";
import dotenv from "dotenv";

dotenv.config();

if (!process.env.CONTENTFUL_CMA_TOKEN) {
  throw new Error("Missing CONTENTFUL_CMA_TOKEN in backend/.env");
}

const managementClient = createClient(
  {
    accessToken: process.env.CONTENTFUL_CMA_TOKEN
  },
  {
    type: "plain"
  }
);

export async function getManagementEnvironment() {
  return {
    spaceId: process.env.CONTENTFUL_SPACE_ID,
    environmentId: process.env.CONTENTFUL_ENVIRONMENT || "master"
  };
}

export default managementClient;
