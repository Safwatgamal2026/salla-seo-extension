// تغيير قيمة حقل React بطريقة صحيحة
function setReactInput(el, value) {
  const lastValue = el.value;
  el.value = value;

  const inputEvent = new Event("input", { bubbles: true });
  const changeEvent = new Event("change", { bubbles: true });

  const tracker = el._valueTracker;
  if (tracker) {
    tracker.setValue(lastValue);
  }

  el.dispatchEvent(inputEvent);
  el.dispatchEvent(changeEvent);
}

// البحث عن حقل بالـ label النصي
function findFieldByLabelText(text) {
  const labels = document.querySelectorAll("label");
  for (const label of labels) {
    if (label.innerText.includes(text)) {
      const input =
        label.querySelector("input, textarea") ||
        document.getElementById(label.getAttribute("for"));
      if (input) return input;
    }
  }
  return null;
}

// البحث عن حقل SEO في سلة
function findSEOFields() {
  return {
    title:
      findFieldByLabelText("عنوان صفحة المنتج") ||
      findFieldByLabelText("Page Title"),

    url:
      findFieldByLabelText("رابط صفحة المنتج") ||
      findFieldByLabelText("SEO Page URL"),

    description:
      findFieldByLabelText("وصف صفحة المنتج") ||
      findFieldByLabelText("Page Description")
  };
}

// وصف المنتج الكبير
function findProductDescription() {
  return findFieldByLabelText("وصف المنتج");
}

// اسم المنتج
function findProductName() {
  return findFieldByLabelText("اسم المنتج");
}

chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
  // قراءة اسم المنتج
  if (req.type === "GET_PRODUCT_NAME") {
    const nameInput = findProductName();
    sendResponse({ name: nameInput?.value || "" });
    return;
  }

  // إدخال البيانات
  if (req.type === "FILL_DATA") {
    const data = req.payload;

    // وصف المنتج
    const desc = findProductDescription();
    if (desc && data.description) {
      setReactInput(desc, data.description);
    }

    // SEO
    const seo = findSEOFields();

    if (seo.title && data.seo?.title) {
      setReactInput(seo.title, data.seo.title);
    }

    if (seo.url && data.seo?.url) {
      setReactInput(seo.url, data.seo.url);
    }

    if (seo.description && data.seo?.description) {
      setReactInput(seo.description, data.seo.description);
    }

    sendResponse({ success: true });
  }
});
