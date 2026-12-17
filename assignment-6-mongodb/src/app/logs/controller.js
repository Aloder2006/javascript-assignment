const service = require('./service');

async function insertLog(req, res) {
  res.status(201).json(await service.insertLog(req.body));
}

module.exports = { insertLog };
