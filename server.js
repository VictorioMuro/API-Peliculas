const app = require('./app');
const sequelize = require('./modules/db');

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await sequelize.sync();
    app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
  } catch (error) {
    console.error(error);
  }
})();