// services/fcm.js
const { GoogleAuth } = require("google-auth-library");
const axios = require("axios");
const path = require("path");

const SERVICE_ACCOUNT = path.join(__dirname, "../service-account.json");
const SA_JSON = require(SERVICE_ACCOUNT);
const PROJECT_ID = SA_JSON.project_id;

const auth = new GoogleAuth({
  keyFile: SERVICE_ACCOUNT,
  scopes: ["https://www.googleapis.com/auth/firebase.messaging"],
});

async function sendNoti(token, title, body, data = {}) {
  try {
    const client = await auth.getClient();
    const at = await client.getAccessToken();
    const accessToken = at.token || at;

    const endpoint = `https://fcm.googleapis.com/v1/projects/${PROJECT_ID}/messages:send`;

    const message = {
      message: {
        token: token,
        notification: {
          title: title,
          body: body,
        },
        android: {
          priority: "HIGH",
          notification: {
            channel_id: "high_importance_channel",
            sound: "default",
            default_sound: true,
            default_vibrate_timings: true,
            visibility: "PUBLIC",
            // ❌ ลบบรรทัด click_action ออกซะ
            // click_action: "FLUTTER_NOTIFICATION_CLICK",
          },
        },
        data: {
          // ❌ ใน data ก็ไม่ต้องใส่ click_action ครับ
          screen: data.screen || "carwash",
          ...data,
        },
      },
    };

    const resp = await axios.post(endpoint, message, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    });

    console.log("✅ Notification sent!", resp.data);
    return resp.data;
  } catch (err) {
    console.error("❌ Error:", err.response?.data || err.message);
    throw err;
  }
}

module.exports = { sendNoti };
