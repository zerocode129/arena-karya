const { BrevoClient } = require('@getbrevo/brevo');
require('dotenv').config({path: '.env.local'});

const api = new BrevoClient({
  apiKey: process.env.BREVO_API_KEY
});

async function main() {
    try {
        await api.transactionalEmails.sendTransacEmail({
          sender: {
            name: "Arena Karya",
            email: "arenakarya.cs@gmail.com",
          },
          to: [{ email: "test@example.com" }],
          subject: "Verify your email",
          htmlContent: "Test email",
        });
        console.log("Success");
    } catch (err) {
        console.error("Error body:", err.response?.body || err);
    }
}
main();
