const express = require('express');
const app = express();
const PORT = 3001;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome GlowList Backend! 😊');
});

app.listen(PORT, () => {
    console.log(`server Glowlist jalan di http://localhost:${PORT}`);
});