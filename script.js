const code = "982YR5";
const inviteLink = "https://minara.ai/home?code=982YR5&from=user";

const toast = document.getElementById("toast");
const copyCodeBtn = document.getElementById("copyCode");
const copyLinkBtn = document.getElementById("copyLink");
const shareBtn = document.getElementById("shareBtn");
const inviteInput = document.getElementById("inviteLink");

function showToast(msg){
  toast.textContent = msg;
  toast.style.opacity = "1";
  window.clearTimeout(showToast._t);
  showToast._t = window.setTimeout(() => {
    toast.textContent = "";
  }, 2200);
}

async function copyText(txt){
  try{
    await navigator.clipboard.writeText(txt);
    return true;
  }catch(e){
    // Fallback
    try{
      const ta = document.createElement("textarea");
      ta.value = txt;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      return true;
    }catch(err){
      return false;
    }
  }
}

copyCodeBtn.addEventListener("click", async () => {
  const ok = await copyText(code);
  showToast(ok ? "紹介コードをコピーしました。" : "コピーに失敗しました。手動で選択してコピーしてください。");
});

copyLinkBtn.addEventListener("click", async () => {
  const ok = await copyText(inviteLink);
  showToast(ok ? "招待リンクをコピーしました。" : "コピーに失敗しました。");
});

shareBtn.addEventListener("click", async () => {
  if (navigator.share){
    try{
      await navigator.share({
        title: "Minara AI 紹介コード 982YR5",
        text: "Minara AI の紹介コード：982YR5（登録リンク付き）",
        url: inviteLink
      });
      showToast("共有しました。");
      return;
    }catch(e){
      // user cancelled or blocked
    }
  }
  const ok = await copyText(inviteLink);
  showToast(ok ? "共有できないため、リンクをコピーしました。" : "共有に失敗しました。");
});

// usability: focus selects link
inviteInput.addEventListener("focus", () => inviteInput.select());
