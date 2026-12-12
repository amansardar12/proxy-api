const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();

app.use(cors());

app.get('/proxy', async (req, res) => {
    try {
        const response = await axios.get('https://api.proxyscrape.com/v2/?request=displayproxies&protocol=http&timeout=10000&country=all&ssl=all&anonymity=all');
        const proxies = response.data.split('\n').filter(p => p.trim() !== '');
        const randomProxy = proxies[Math.floor(Math.random() * proxies.length)];
        
        res.json({ status: "success", proxy: randomProxy });
    } catch (error) {
        res.status(500).json({ status: "error", message: "Proxy fetch failed" });
    }
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Proxy server running");
});
