const express = require("express");
const { getAllKyc, submitKyc, getUsersKYC } = require("../controllers/kyc.controller");
const { verifyToken } = require("../midleware.js/auth.midleware");
const { upload } = require("../midleware.js/upload");

const router = express.Router();

router.post("/", verifyToken, upload.fields([
    { name: "panDocument", maxCount: 1 },
    { name: "gstDocument", maxCount: 1 },
  ]), submitKyc);
  
router.get("/getUsersKYC",verifyToken,getUsersKYC)


module.exports=router