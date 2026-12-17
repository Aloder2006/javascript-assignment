const app = require('./app');
const { close, connect } = require('./common/db');

async function start() {
  await connect();
  const port = Number(process.env.PORT || 3000);
  const host = process.env.HOST || '127.0.0.1';
  const server = app.listen(port, host, () => {
    console.log(`Listening on http://${host}:${server.address().port}`);
  });
  server.on('error', async (error) => {
    console.error(error.message);
    await close();
    process.exitCode = 1;
  });
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.once(signal, () => server.close(() => close()));
  }
}

start().catch(async (error) => {
  console.error(error.message);
  await close();
  process.exitCode = 1;
});
