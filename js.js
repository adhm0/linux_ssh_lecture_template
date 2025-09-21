// وظيفة بسيطة للتنقل السلس للأقسام
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// منع إعادة تحميل الصفحة عند إرسال الفورم (محاكاة)
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("تم إرسال رسالتك بنجاح ✅");
    form.reset();
  });
});
