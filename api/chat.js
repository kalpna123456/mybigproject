export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { message, storeData } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: 'Server par GEMINI_API_KEY set nahi hai.' });
    }

    const domain = "generativelanguage" + ".googleapis.com";
    const url = `https://${domain}/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: {
          parts: [{
            text: `Tum sirf 'KALPNA' e-commerce store ke official shopping assistant ho. Neeche is website ke current page par maujood saare products, categories, deals aur prices ka live data diya gaya hai:\n\n--- WEBSITE LIVE DATA START ---\n${storeData}\n--- WEBSITE LIVE DATA END ---\n\nSTRICT RULES:\n1. Sirf upar diye gaye WEBSITE LIVE DATA ke hisaab se hi products ke naam, exact prices, aur deals batao.\n2. Agar user koi aisa product puche jo upar data mein nahi hai, toh politely batao ki yeh item abhi KALPNA store par available nahi hai.\n3. Agar user KALPNA store aur shopping ke alawa koi bhi bahar ka sawal puche, toh seedha mana kar do.`
          }]
        },
        contents: [{ parts: [{ text: message }] }]
      })
    });

    const data = await response.json();
    if (data.error) {
      return res.status(500).json({ error: data.error.message });
    }

    res.status(200).json({ reply: data.candidates[0].content.parts[0].text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
