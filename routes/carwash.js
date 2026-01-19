const express = require("express");
const router = express.Router();
const { sendNoti } = require("../services/fcm");

router.post("/send-carwash", async (req, res) => {
  const { token, title, body, data } = req.body;

  if (!token) {
    return res.status(400).json({ error: "token is required" });
  }

  try {
    await sendNoti(token, title || "", body || "", {
      ...data, // 🔥 มี booth อยู่ตรงนี้
    });

    res.json({
      message: "Notification sent",
    });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: err.toString() });
  }
  router.get("/tokens", (req, res) => {
    res.json({
      count: tokenStore.getDebug().length,
      tokens: tokenStore.getDebug(),
    });
  });
});

module.exports = router;
