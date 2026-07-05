const loggerTwo = (req, res, next) => {
  const originalSend = res.send;

  res.send = function (data) {
    console.log(`${req.method} ${req.url} → ${res.statusCode}`);
    originalSend.call(this, data);
  };

  next();
};

module.exports = loggerTwo;
