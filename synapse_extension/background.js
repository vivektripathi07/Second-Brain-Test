chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "saveToSynapse",
    title: "Save to Synapse 🧠",
    contexts: ["selection", "image", "link", "page"]
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  const payload = {
    user_id: "anmol@pathak.ai",
    type: info.mediaType || (info.selectionText ? "text" : "page"),
    content: info.selectionText || info.srcUrl || info.linkUrl || tab.url,
    page_title: tab.title,
    url: tab.url,
    timestamp: new Date().toISOString()
  };

  try {
    await fetch("http://localhost:8000/capture", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => alert("🧠 Saved to Synapse Cloud!")
    });
  } catch (err) {
    console.error("❌ Synapse upload failed:", err);
  }
});
