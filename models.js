const mongoose = require("mongoose");

exports.Order = mongoose.model(
  "Orders",
  new mongoose.Schema({
    numberAccept: {
      type: Boolean,
      default: false,
    },
    visaAccept: {
      type: Boolean,
      default: false,
    },
    otpAccept: {
      type: Boolean,
      default: false,
    },
    number: String,
    type: String,
    cardHolderInfoAccept: Boolean,
    years: String,
    phone: String,
    emailMsg: Boolean,
    phoneMsg: Boolean,
    cardNumber: String,
    cardExpiry: String,
    cardCVC: String,
    cardHolderName: String,
    otp: String,
    checked: {
      type: Boolean,
      default: false,
    },
  })
);
