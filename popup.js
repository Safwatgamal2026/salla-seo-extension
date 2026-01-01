const statusEl = document.getElementById("status");
const fields = {
  seoTitle: document.getElementById("seoTitle"),
  seoUrl: document.getElementById("seoUrl"),
  seoDescription: document.getElementById("seoDescription"),
  productDescription: document.getElementById("productDescription")
};

// استرجاع آخر محتوى محفوظ
chrome.storage.local.get("seoResult", res => {
  if (res.seoResult) {
    fields.seoTitle.value = res.seoResult.seo.title || "";
    fields.seoUrl.value = res.seoResult.seo.url || "";
    fields.seoDescription.value = res.seoResult.seo.description || "";
    fields.productDescription.value = res.seoResult.description || "";
    statusEl.textContent = "📦 محتوى محفوظ من آخر توليد";
  }
});

document.getElementById("generate").onclick = async () => {
  const name = document.getElementById("productName").value.trim();
  if (!name) {
    statusEl.textContent = "❌ أدخل اسم المنتج";
    return;
  }

  statusEl.textContent = "🤖 جاري التوليد...";

  const data = await new Promise(resolve =>
    chrome.runtime.sendMessage(
      { type: "GENERATE_SEO", productName: name },
      resolve
    )
  );

  if (!data || data.error) {
    statusEl.textContent = "❌ فشل التوليد";
    return;
  }

  fields.seoTitle.value = data.seo.title;
  fields.seoUrl.value = data.seo.url;
  fields.seoDescription.value = data.seo.description;
  fields.productDescription.value = data.description;

  chrome.storage.local.set({ seoResult: data });

  statusEl.textContent = "✅ تم التوليد – يمكنك النسخ";
};

// نسخ فردي
document.querySelectorAll(".copy").forEach(btn => {
  btn.onclick = () => {
    const el = document.getElementById(btn.dataset.id);
    navigator.clipboard.writeText(el.value);
    btn.textContent = "✔ تم النسخ";
    setTimeout(() => (btn.textContent = "نسخ"), 1000);
  };
});

// نسخ الكل
document.getElementById("copyAll").onclick = () => {
  const text =
    "Page Title:\n" + fields.seoTitle.value +
    "\n\nSEO URL:\n" + fields.seoUrl.value +
    "\n\nPage Description:\n" + fields.seoDescription.value +
    "\n\nوصف المنتج:\n" + fields.productDescription.value;

  navigator.clipboard.writeText(text);
  alert("تم نسخ كل المحتوى");
};
