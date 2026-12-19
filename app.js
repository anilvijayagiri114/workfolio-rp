document.querySelector("#year").textContent = new Date().getFullYear();

const toast = document.querySelector("#toast");
let toastTimer;

document.querySelector(".copy-email").addEventListener("click", async (event) => {
  const email = event.currentTarget.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    toast.textContent = "Email address copied";
  } catch {
    toast.textContent = email;
  }
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
});
