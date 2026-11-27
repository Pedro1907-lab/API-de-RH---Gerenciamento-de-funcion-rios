const app = require("./app");
const connectDB = require("./config/database");
const PORT = process.env.PORT || 3000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
      console.log(`Swagger: http://localhost:${PORT}/api-docs`);
    });
  })
  .catch((error) => {
    console.error("Não foi possível iniciar o servidor:", error.message);
    process.exitCode = 1;
  });
