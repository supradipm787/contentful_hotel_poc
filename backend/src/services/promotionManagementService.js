

import managementClient, {
  getManagementEnvironment
} from "../config/contentfulManagement.js";

const CONTENT_TYPE_ID = "promotionalOffer";
const LOCALE = "en-US";

export async function createAndPublishPromotion(data) {

  // Step 1: Get Space and Environment IDs
  const { spaceId, environmentId } =
    await getManagementEnvironment();

  // Step 2: Create a draft entry
  const entry = await managementClient.entry.create(
    {
      spaceId,
      environmentId,
      contentTypeId: CONTENT_TYPE_ID
    },
    {
      fields: {
        offerTitle: {
          [LOCALE]: data.offerTitle
        },
        offerDescription: {
          [LOCALE]: data.offerDescription
        },
        discountPercentage: {
          [LOCALE]: Number(data.discountPercentage)
        },
        validUntil: {
          [LOCALE]: data.validUntil
        },
        offerCode: {
          [LOCALE]: data.offerCode
        }
      }
    }
  );

  // Step 3: Publish the entry
  const publishedEntry = await managementClient.entry.publish(
    {
      spaceId,
      environmentId,
      entryId: entry.sys.id
    },
    entry
  );

  // Step 4: Return the published offer
  return {
    id: publishedEntry.sys.id,
    offerTitle: publishedEntry.fields.offerTitle?.[LOCALE],
    offerDescription: publishedEntry.fields.offerDescription?.[LOCALE],
    discountPercentage: publishedEntry.fields.discountPercentage?.[LOCALE],
    validUntil: publishedEntry.fields.validUntil?.[LOCALE],
    offerCode: publishedEntry.fields.offerCode?.[LOCALE],
    published: true
  };
}
