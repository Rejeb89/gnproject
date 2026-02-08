const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();
const app = express();
const port = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());
const authRoutes = require('./routes/auth.routes');
const inventoryRoutes = require('./routes/inventory.routes');
app.use('/api/auth', authRoutes);
app.use('/api/inventory', inventoryRoutes);
app.get('/', (req, res) => {
  res.send('GN Dashboard API is running');
});
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
