const { Kyc, User } = require("../models");

const getUsersKYC = async (req, res) => {
  try {
    const userId = req.user.id;
    console.log("🚀 ~ userId:", userId);

    const kycRecord = await Kyc.findAll({ where: { userId } });
    console.log("🚀 ~ kycRecord:", kycRecord);

    if (!kycRecord) {
      return res.json({
        overallStatus: "Not Submitte  d",
        message: "KYC not found",
      });
    }

    res.json(kycRecord);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

const submitKyc = async (req, res) => {
  try {
    const userId = req.user.id;

    const {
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
    } = req.body;

    const kycRecord = await Kyc.create({
      userId,
      userName,
      email,
      gender,
      storeName,
      panCardNumber,
      nameOnPanCard,
      dateOfBirth,
      typeOfCompany,
      businessType,
      panDocument: req.files?.panDocument?.[0]?.path || null,
      gstNumber,
      tradeName,
      gstType,
      gstDocument: req.files?.gstDocument?.[0]?.path || null,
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
    });

    res.status(201).json({
      message: "KYC form submitted successfully",
      data: kycRecord,
    });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};

const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    console.log("🚀 ~ status:", status)
    const kyc = await Kyc.findByPk(req.params.id);
    if (!kyc) return res.status(404).json({ message: "KYC not found" });

    kyc.status = status;
    await kyc.save();

    res.json({ message: "KYC status updated", kyc });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  submitKyc,
  getUsersKYC,
  updateStatus,
};
