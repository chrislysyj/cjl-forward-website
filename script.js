// Everything on the page works without this file. It adds scroll movement and the copy button.

const root = document.documentElement;

if ("IntersectionObserver" in window) {
  root.classList.add("js");
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      // Also settle sections already scrolled past, such as after following a link
      if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
        entry.target.classList.add("driven");
        observer.unobserve(entry.target);
      }
    }
  }, { rootMargin: "0px 0px -30% 0px" });
  document.querySelectorAll("[data-drive]").forEach((section) => observer.observe(section));
}

const copyButton = document.querySelector(".copy");
const copyStatus = document.querySelector(".copy-status");
const address = document.querySelector("#email-address");

if (copyButton) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      copyStatus.textContent = "Address copied";
    } catch {
      getSelection().selectAllChildren(address);
      copyStatus.textContent = "Address selected. Copy it from here.";
    }
    setTimeout(() => { copyStatus.textContent = ""; }, 4000);
  });
}
