const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Ana sayfa - çalışıyor mu testi
app.get('/', (req, res) => {
  res.json({ 
    durum: 'Çalışıyor!', 
    mesaj: 'Paraşüt Tahsilat API hazır',
    tarih: new Date().toISOString()
  });
});

// Sağlık kontrolü (Render bunu kullanacak)
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server ${PORT} portunda çalışıyor`);
});
