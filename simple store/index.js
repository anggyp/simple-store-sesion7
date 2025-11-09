const express = require('express');
const app = express();
const port = 3000;

const publicRoutes = require('./routes/public');
const apiRoutes = require('./routes/api');

app.use('/api', apiRoutes);
app.use('/', publicRoutes);

app.listen(port, () => {
  console.log(`Simple store app listening at http://localhost:${port}`);
});
