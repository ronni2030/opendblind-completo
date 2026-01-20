const app = require("./app");
const port = 8888;

app.listen(port, () => {
  console.log(`El servidor está escuchando en el puerto ${port}`);
});