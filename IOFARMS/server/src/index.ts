import { createApp } from './app.js';
import { env } from './config/env.js';

const app = createApp();

app.listen(env.PORT, () => {
  console.log(`[IOFARMS API v1] Listening on http://localhost:${env.PORT}/api/v1/health`);
});
