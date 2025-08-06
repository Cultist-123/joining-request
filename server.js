const express = require("express");
const multer = require("multer");
const cors = require("cors");
const axios = require("axios");
const app = express();
const port = 3000;

const upload = multer();
app.use(cors());
app.use(express.static("public")); // Serves your frontend files

// Replace with your actual webhook URL
const webhookURL = "https://discord.com/api/webhooks/your-webhook-url-here";

app.post("/api/send", upload.none(), async (req, res) => {
  try {
    const {
      name,
      accid,
      canvc,
      canping,
      pets
    } = req.body;

    const petData = JSON.parse(pets);
    const petFields = petData.map((pet, i) =>
      `**${i + 1}. ${pet.name}** → Level: ${pet.level}, OB: ${pet.ob}`
    ).join("\n");

    const embed = {
      title: "🧸 New Panda Request Submission",
      color: 0xffcc00,
      fields: [
        { name: "🧱 In-Game Name", value: name || "None", inline: true },
        { name: "🆔 Account ID", value: accid || "None", inline: true },
        { name: "🎙️ VC Available", value: canvc || "None", inline: true },
        { name: "📌 Respond to Ping", value: canping || "None", inline: true },
        { name: "🐾 OB Pets", value: petFields || "None" }
      ],
      timestamp: new Date()
    };

    await axios.post(webhookURL, {
      embeds: [embed]
    });

    res.status(200).send("Sent!");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error sending request");
  }
});

app.listen(port, () => {
  console.log(`✅ Server running on http://localhost:${port}`);
});
