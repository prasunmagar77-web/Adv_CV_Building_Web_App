const sendEmails = require("../utils/emails");

async function EmailSender(req, res) {
  const { email } = req.body;
  if (!email)
    return res.status(400).json({
      msg: `Email is required`,
    });

  try {
    await sendEmails({
      to: email,
      subject: "welcome",
      html: `<h1>Thank for signing up</h1>`,
    });
    res.json({ msg: "Email send" });
  } catch (error) {
    res.status(500).json({ msg: "could not send email" });
  }
}

module.exports = { EmailSender };
