const express = require("express");
const homeMessage = require("./home_logic");
const aboutMessage = require("./about_logic");
const contactMessage = require("./contact_logic");

module.exports = (() => {
  const router = express.Router();

  router.get("/", (req, res) => {
    res.send(homeMessage);
  });

  router.get("/about", (req, res) => {
    res.send(aboutMessage);
  });

  router.get("/contact", (req, res) => {
    res.send(contactMessage);
  });

  return router;
})();






