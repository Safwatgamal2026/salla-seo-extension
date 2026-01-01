const OPENROUTER_API_KEY = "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";
const STORE_NAME = "وفير";

// استخراج JSON بأمان
function extractJSON(text) {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try {
    return JSON.parse(match[0]);
  } catch {
    return null;
  }
}

async function generateSEO(productName) {
  const prompt = `
أنت خبير تسويق و SEO محترف لمتاجر التجارة الإلكترونية.

اسم المتجر: ${STORE_NAME}
اسم المنتج: ${productName}

المطلوب:
- كتابة وصف منتج طويل جدًا (من 800 إلى 1200 كلمة)
- متوافق مع SEO 100%
- منظم بعناوين H2 و H3
- أسلوب تسويقي إقناعي
- ذكر اسم المتجر "${STORE_NAME}" بشكل طبيعي
- توضيح الفوائد، الاستخدامات، ولماذا المنتج مناسب
- بدون حشو أو تكرار

ثم أرجع النتيجة بصيغة JSON فقط:

{
  "subtitle": "عنوان فرعي جذاب",
  "promoTitle": "عنوان ترويجي",
  "description": "وصف HTML طويل جدًا",
  "keywords": ["كلمة مفتاحية 1", "كلمة مفتاحية 2"],
  "tags": ["وسم1","وسم2","وسم3","وسم4","وسم5","وسم6","وسم7","وسم8","وسم9","وسم10"],
  "seo": {
    "title": "Page Title (≤ 60 حرف)",
    "url": "seo-friendly-url-in-english",
    "description": "Page Description (≤ 160 حرف)"
  }
}

مهم:
- JSON فقط
- لا أي نص خارج JSON
`;

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "mistralai/mistral-7b-instruct",
      messages: [
        { role: "system", content: "You generate strict JSON only." },
        { role: "user", content: prompt }
      ],
      temperature: 0.4,
      max_tokens: 3000
    })
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(err);
  }

  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error("Empty AI response");

  const json = extractJSON(text);
  if (!json) throw new Error("Invalid JSON from model");

  return json;
}

chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
  if (req.type === "GENERATE_SEO") {
    generateSEO(req.productName)
      .then(res => sendResponse(res))
      .catch(err =>
        sendResponse({ error: true, message: err.message })
      );
    return true;
  }
});
