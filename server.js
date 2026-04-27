const app = require('./app');
const sequelize = require('./modules/db');

const PORT = 3000;

(async () => {
  try {
    await sequelize.sync();
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error(error);
  }
})();