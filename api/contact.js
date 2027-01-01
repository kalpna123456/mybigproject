// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const path = require('node:path');
// require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

// const app = express();
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // 1. MongoDB Connection Caching (Vercel Serverless ke liye zaroori)
// let isConnected = false;

// async function connectDB() {
//   if (isConnected) return;
//   try {
//     await mongoose.connect("mongodb+srv://kalpna:xjbiZnAIbVLUTRnj@cluster0.eqwffvd.mongodb.net/mybigproject");
//     isConnected = true;
//     console.log('MongoDB Connected!');
//   } catch (err) {
//     console.error('DB Error:', err);
//   }
// }

// // 2. Mongoose Model (Overwriting error se bachne ke liye)
// const contactSchema = new mongoose.Schema({
//   name: String,
//   phone: String,
//   email: String,
//   message: String,
//   date: { type: Date, default: Date.now }
// });

// const Contact = mongoose.models.Contact || mongoose.model('Contact', contactSchema);

// // 3. Info Save Karne Ka Route
// app.post('/api/contact', async (req, res) => {
//   await connectDB();
//   try {
//     await Contact.create(req.body);
//     res.send('<h2>Shukriya! Aapki info save ho gayi hai.</h2><a href="/">Back to Home</a>');
//   } catch (err) {
//     console.error(err);
//     res.status(500).send('Error: Data save nahi hua.');
//   }
// });

// // 4. Saved Info Dekhne Ka Route
// app.get('/api/messages', async (req, res) => {
//   await connectDB();
//   try {
//     const data = await Contact.find().sort({ date: -1 });
//     res.json(data);
//   } catch (err) {
//     res.status(500).json({ error: 'Data load nahi hua.' });
//   }
// });

// // 5. Localhost par HTML pages aur server chalane ke liye
// if (process.env.NODE_ENV !== 'production') {
//   const rootDir = path.join(__dirname, '..');
//   app.use(express.static(rootDir));

//   app.get('/', (req, res) => res.sendFile(path.join(rootDir, 'index.html')));
//   app.get('/card', (req, res) => res.sendFile(path.join(rootDir, 'card.html')));
//   app.get('/categories', (req, res) => res.sendFile(path.join(rootDir, 'categories.html')));
//   app.get('/collection', (req, res) => res.sendFile(path.join(rootDir, 'collection.html')));
//   app.get('/creators', (req, res) => res.sendFile(path.join(rootDir, 'creators.html')));
//   app.get('/deals', (req, res) => res.sendFile(path.join(rootDir, 'deals.html')));
//   app.get('/giftcards', (req, res) => res.sendFile(path.join(rootDir, 'giftcards.html')));
//   app.get('/contact', (req, res) => res.sendFile(path.join(rootDir, 'contact.html')));

//   app.listen(5000, () => console.log('Server running at http://localhost:5000'));
// }

// // Vercel ke liye app export karein
// module.exports = app;




const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('node:path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 1. MongoDB Connection Caching (Vercel Serverless ke liye zaroori)
let isConnected = false;

async function connectDB() {
  if (isConnected) return;
  try {
    await mongoose.connect("mongodb+srv://kalpna:xjbiZnAIbVLUTRnj@cluster0.eqwffvd.mongodb.net/mybigproject");
    isConnected = true;
    console.log('MongoDB Connected!');
  } catch (err) {
    console.error('DB Error:', err);
  }
}

// 2. Mongoose Model (Overwriting error se bachne ke liye)
const contactSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  message: String,
  date: { type: Date, default: Date.now }
});

const Contact = mongoose.models.Contact || mongoose.model('Contact', contactSchema);

// 3. Info Save Karne Ka Route
app.post('/api/contact', async (req, res) => {
  await connectDB();
  try {
    await Contact.create(req.body);
    res.send('<h2>Shukriya! Aapki info save ho gayi hai.</h2><a href="/">Back to Home</a>');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error: Data save nahi hua.');
  }
});

// 4. Saved Info Dekhne Ka Route
app.get('/api/messages', async (req, res) => {
  await connectDB();
  try {
    const data = await Contact.find().sort({ date: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Data load nahi hua.' });
  }
});

// 5. AI Shopping Assistant Route
app.post('/api/chat', async (req, res) => {
  try {
    const { message, storeData } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: 'Server par GEMINI_API_KEY set nahi hai.' });
    }

    const domain = "generativelanguage" + ".googleapis.com";
    const fullUrl = `https://${domain}/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`;

    const response = await fetch(fullUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: {
          parts: [{
            text: `Tum sirf 'KALPNA' e-commerce store ke official shopping assistant ho. Neeche is website ke current page par maujood saare products, categories, deals aur prices ka live data diya gaya hai:

--- WEBSITE LIVE DATA START ---
${storeData}
--- WEBSITE LIVE DATA END ---

STRICT RULES:
1. Sirf upar diye gaye WEBSITE LIVE DATA ke hisaab se hi products ke naam, exact prices, aur deals batao. Apni taraf se koi bhi nakli price ya product mat banao.
2. Agar user kisi product ka price puche jo upar data mein likha hai, toh wahi exact price (aur currency symbol) batao.
3. Agar user koi aisa product puche jo upar data mein nahi hai, toh politely batao ki yeh item abhi KALPNA store par available nahi hai.
4. Agar user KALPNA store aur shopping ke alawa koi bhi bahar ka sawal puche (jaise coding, math, movies, jokes, general knowledge), toh seedha mana kar do aur kaho: "Maaf kijiyega, mujhe sirf KALPNA store ki shopping aur products mein madad karne ke liye rakha gaya hai."`
          }]
        },
        contents: [{ parts: [{ text: message }] }]
      })
    });

    const data = await response.json();
    if (data.error) {
      return res.status(500).json({ error: data.error.message });
    }
    res.json({ reply: data.candidates[0].content.parts[0].text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 6. Localhost par HTML pages aur server chalane ke liye
if (process.env.NODE_ENV !== 'production') {
  const rootDir = path.join(__dirname, '..');
  app.use(express.static(rootDir));

  app.get('/', (req, res) => res.sendFile(path.join(rootDir, 'index.html')));
  app.get('/card', (req, res) => res.sendFile(path.join(rootDir, 'card.html')));
  app.get('/categories', (req, res) => res.sendFile(path.join(rootDir, 'categories.html')));
  app.get('/collection', (req, res) => res.sendFile(path.join(rootDir, 'collection.html')));
  app.get('/creators', (req, res) => res.sendFile(path.join(rootDir, 'creators.html')));
  app.get('/deals', (req, res) => res.sendFile(path.join(rootDir, 'deals.html')));
  app.get('/giftcards', (req, res) => res.sendFile(path.join(rootDir, 'giftcards.html')));
  app.get('/contact', (req, res) => res.sendFile(path.join(rootDir, 'contact.html')));

  app.listen(5000, () => console.log('Server running at http://localhost:5000'));
}

// Vercel ke liye app export karein
module.exports = app;
