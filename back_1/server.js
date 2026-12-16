const app = require("./src/app");
const config = require("./src/CONFIG/config");
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
dns.setDefaultResultOrder("ipv4first");
const ConnectDB = require("../back_1/src/DB/db");
const connectCloudinary = require("./src/CONFIG/cloudinary");



connectCloudinary();
ConnectDB();

app.listen(config.port, () => {
  console.log(`http://localhost:${config.port}`);
});
