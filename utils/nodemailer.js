// require('dotenv').config();
// const nodemailer = require('nodemailer');
// const transporter = nodemailer.createTransport({
//   service: 'gmail',
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

// module.exports = transporter;

require('dotenv').config();
const axios = require('axios');

const transporter = {
  async sendMail({ to, subject, text, html }) {
    const res = await axios.post(
      'https://api.brevo.com/v3/smtp/email',
      {
        sender: { email: process.env.EMAIL_USER, name: 'Yourbookingsatyourspace' },
        to: [{ email: to }],
        subject,
        ...(html ? { htmlContent: html } : { textContent: text }),
      },
      {
        headers: {
          'api-key': process.env.BREVO_API_KEY,
          'Content-Type': 'application/json',
        },
      }
    );
    return { response: `Brevo messageId ${res.data.messageId}` };
  },
};

module.exports = transporter;