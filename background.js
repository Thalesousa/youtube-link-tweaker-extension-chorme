chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "modifyYouTubeLink",
    title: "Abrir link sem add'",
    contexts: ["link"]
    // documentUrlPatterns removido!
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  const url = info.linkUrl;

  if (!url || !url.includes("youtube.com")) return;

  const modifiedUrl = url.replace("youtube.com", "yout-ube.com");

  chrome.tabs.create({ url: modifiedUrl });
});
