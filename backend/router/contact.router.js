const express = require("express");
const MessageModel = require("../schema/contact.models");
const router = express.Router();

router.post("/message", async (req, res) => {
  const { name, email, subject, message } = req.body;

  try {
    const sms = await MessageModel.create({ name, email, subject, message });
    res.status(201).send({
      success: true,
      message: "Send message seccessfully!",
      sms: sms,  
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Interval server error!",
      sms: null,
    });
  }
});

module.exports = router;
