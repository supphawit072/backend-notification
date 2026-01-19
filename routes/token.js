// routes/token.js
const express = require("express");
const router = express.Router();

/**
 * STORAGE กลาง (RAM)
 * บันทึกอัตโนมัติทุกครั้งที่แอปเปิด
 */
const tokenStore = {
  tokens: [],

  save({ token, platform }) {
    const existing = this.tokens.find((t) => t.token === token);

    if (!existing) {
      this.tokens.push({
        token,
        platform: platform || "unknown",
        lastSeen: new Date(),
      });
      console.log("✅ NEW TOKEN SAVED");
    } else {
      existing.lastSeen = new Date();
      console.log("♻️ TOKEN UPDATED (lastSeen)");
    }
  },

  getAll() {
    return this.tokens.map((t) => t.token);
  },

  getDebug() {
    return this.tokens;
  },
};

// ==============================
// POST /api/save-token
// Flutter เรียกอัตโนมัติทุกครั้งที่เปิดแอป
// ==============================
router.post("/save-token", (req, res) => {
  console.log("📥 Received:", req.body);

  const { token, platform } = req.body;

  if (!token) {
    return res.status(400).json({ error: "Token is required" });
  }

  // 🔥 บันทึกอัตโนมัติทันที
  tokenStore.save({ token, platform });

  res.json({ status: "ok" });
});

// ==============================
// GET /api/tokens (ดูสถานะ)
// ==============================

// 🔥 export สำหรับใช้ยิง notification
module.exports = {
  router,
  tokenStore,
};
