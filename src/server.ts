import "dotenv/config";

import app from "./app";
import { ensureDefaultUsers } from "./modules/auth/auth.service";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await ensureDefaultUsers();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error("Failed to start server", error);
  process.exit(1);
});
