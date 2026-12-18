const { rateLimit } = require("express-rate-limit");

const limit = rateLimit({
  windowMs: 20000,

  limit: 3,

  message : {

    message : "you exceeded the limit try later ! "
  } , 
  statusCode : 429  

});


module.exports = limit