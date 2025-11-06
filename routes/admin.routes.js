const express = require ("express");


const { isAdmin, verifyToken } = require ("../midleware.js/auth.midleware.js");
const { upload } = require("../midleware.js/upload.js");
const { createSellerWithKyc, getAllKyc } = require("../controllers/admin.controller.js");
const { updateStatus } = require("../controllers/kyc.controller.js");

const router = express.Router();
router.use(verifyToken, isAdmin);

// router.get("/config", getAll);
// router.post("/config", createConfig);


router.post(
  "/create-seller",
  verifyToken,
  isAdmin,
  upload.fields([
    { name: "panDocument", maxCount: 1 },
    { name: "gstDocument", maxCount: 1 },
  ]),
  createSellerWithKyc
);


router.get(
  "/sellers",
  verifyToken,
  isAdmin,
  getAllKyc
);

router.patch("/kyc/:id/status", verifyToken, isAdmin,updateStatus);


module.exports=router