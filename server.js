import express from 'express';

const PORT = 5000;

const app = express();

app.get('/', (req, res) => {
  return res.json({msg : 'Hello from the server'})
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
