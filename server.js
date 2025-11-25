// server.js
const express = require("express");
const bodyParser = require("body-parser");

const app = express();

// Render يديك PORT في متغير بيئة
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// مسار للتجربة فقط
app.get("/", (req, res) => {
  res.send("PureCat Connect API is running ✅");
});

// Webhook من سلة
app.post("/webhooks/salla", (req, res) => {
  console.log("📦 سلة Webhook:", JSON.stringify(req.body, null, 2));
  // TODO: هنا هنضيف منطق التعامل مع الطلب/السلة المتروكة
  res.sendStatus(200);
});

// Webhook من واتساب (لو احتجناه لاحقاً)
app.post("/webhooks/whatsapp", (req, res) => {
  console.log("💬 WhatsApp Webhook:", JSON.stringify(req.body, null, 2));
  res.sendStatus(200);
});

app.listen(PORT, () => {
  console.log(`✅ Server listening on port ${PORT}`);
});
