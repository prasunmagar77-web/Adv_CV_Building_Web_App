const {Resend} = require("resend");
const config = require("../CONFIG/config");

const resend = new Resend(config.resend_api_key);

const sendEmails = async ({ from, to, subject, html }) => {
  const { data, error } = await resend.emails.send({
    from: "onboarding@resend.dev",
    to,
    subject,
    html,
  });

  if (error) {
    return res.status(400).json({ error });
  }

  res.status(200).json( data );
};

module.exports = sendEmails;

