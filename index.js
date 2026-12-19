const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Halo dari latihan dependensi!'));
const port = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(port, () => console.log(`Server jalan di port ${port}`));
}
module.exports = app;
const = ;
