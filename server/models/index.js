const User = require("./User");
const QuoteRequest = require("./QuoteRequest");
const Report = require("./Report");

User.hasMany(QuoteRequest);
QuoteRequest.belongsTo(User);

QuoteRequest.hasOne(Report);
Report.belongsTo(QuoteRequest);

module.exports = {
  User,
  QuoteRequest,
  Report,
};