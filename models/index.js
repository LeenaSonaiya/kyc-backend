const Configuration = require("./configration.model");
const Kyc = require("./kyc.model");
const User = require("./user.model");


User.hasMany(Kyc, { foreignKey: "userId" });
Kyc.belongsTo(User, { foreignKey: "userId" });


module.exports = { User, Kyc ,Configuration};
