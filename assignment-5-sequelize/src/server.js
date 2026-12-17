const app = require('./app');
const sequelize = require('./common/db/connection');

async function start() {
  await sequelize.authenticate();
  await sequelize.sync();
  const port = Number(process.env.PORT || 3000);
  app.listen(port, '127.0.0.1', () => console.log(`Server listening at http://127.0.0.1:${port}`));
}

start().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
