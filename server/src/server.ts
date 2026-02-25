import app from "./app.js";
import { port } from "./config/secrets.js";
import logger from "./config/winston.logger.js";

app.listen(port, () => {
  logger.info(`Server is running on port http://localhost:${port}`);
});
