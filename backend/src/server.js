import { createApp } from './app.js';
import { connectDb } from './config/db.js';
import { env } from './config/env.js';

const app = createApp();

connectDb()
  .then(() => {
    app.listen(env.port, () => {
      console.log(`Backend running on port ${env.port}`);
    });
  })
  .catch((error) => {
    console.error('Failed to connect to MongoDB', error);
    process.exit(1);
  });
