// emailTemplates.js
export const approvalEmail = (bussinessName) => `
  <div style="font-family: sans-serif; padding: 20px;">
    <h2>Welcome to Village Datasets!</h2>
    <p>Hi ${bussinessName},</p>
    <p>We are excited to inform you that your admin account has been <strong>Approved</strong>.</p>
    <p>You can now log in to your dashboard to:</p>
    <ul>
      <li>Generate API Keys</li>
      <li>Access State-wise Village Data</li>
      <li>Monitor your API usage</li>
    </ul>
    <a href="https://your-app.com/login" style="background: #3b82f6; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Login to Dashboard</a>
  </div>
`;