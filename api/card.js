export default async function handler(req, res) {
  try {
    const objectId = req.query.objectId;

    if (!objectId) {
      return res.status(200).json({ results: [] });
    }

    const hubspotResponse = await fetch(
      `https://api.hubapi.com/crm/v3/objects/contacts/${objectId}?properties=linkedin_photo_url`,
      {
        headers: {
          Authorization: `Bearer ${process.env.HUBSPOT_TOKEN}`
        }
      }
    );

    if (!hubspotResponse.ok) {
      return res.status(200).json({ results: [] });
    }

    const data = await hubspotResponse.json();
    const imageUrl = data?.properties?.linkedin_photo_url;

    if (!imageUrl) {
      return res.status(200).json({ results: [] });
    }

    return res.status(200).json({
      results: [
        {
          objectId: objectId,
          title: "LinkedIn Profile Image",
          sections: [
            {
              type: "IMAGE",
              url: imageUrl
            }
          ]
        }
      ]
    });
  } catch (error) {
    return res.status(200).json({ results: [] });
  }
}
