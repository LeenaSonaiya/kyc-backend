
// controllers/adminController.js
const bcrypt = require("bcrypt");
const User = require("../models/user.model");
const Kyc = require("../models/kyc.model");


exports.createSellerWithKyc = async (req, res) => {
  try {
    const {
      userName,
      email,
      password,

      // Personal Info
      
      gender,

      // KYC Details
      storeName,
      panCardNumber,
      nameOnPanCard,
      dateOfBirth,
      typeOfCompany,
      businessType,

      // GST Details
      gstNumber,
      tradeName,
      gstType,
      gstAddress,
      gstPincode,
      gstCountry,
      gstState,
      gstCity,

      // Warehouse Details
      warehouseName,
      contactPersonName,
      contactPersonMobile,
      warehouseAddress,
      warehousePincode,
      warehouseCountry,
      warehouseState,
      warehouseCity,

      
    } = req.body;

    const panDocument = req.files?.panDocument
      ? req.files.panDocument[0].path
      : null;
    const gstDocument = req.files?.gstDocument
      ? req.files.gstDocument[0].path
      : null;

    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);
    const seller = await User.create({
      userName,
      email,
      password: hashed,
      role: "seller",
    });
    const status="Approved"

    const kyc = await Kyc.create({
      userId: seller.id,
      userName,
      email,
      gender,

      storeName,
      panCardNumber,
      nameOnPanCard,
      dateOfBirth,
      typeOfCompany,
      businessType,
      panDocument,

      gstNumber,
      tradeName,
      gstType,
      gstDocument,
      gstAddress,
      gstPincode,
      gstCountry,
      gstState,
      gstCity,

      warehouseName,
      contactPersonName,
      contactPersonMobile,
      warehouseAddress,
      warehousePincode,
      warehouseCountry,
      warehouseState,
      warehouseCity,
      
      status
    });

    res.status(201).json({
      message: "Seller and KYC create successfully",
      seller,
      kyc,
    });
  } catch (err) {
    console.error("error==?>", err);
    res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};


exports.getAllKyc = async (req, res) => {
  try {
    const kycRecords = await Kyc.findAll({
      include: [
        {
          model: User,
          attributes: ["userName", "email"],
        },
      ],
    });

    res.status(200).json({
      message: "All KYC records fetched successfully",
      data: kycRecords,
    });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error });
  }
};

