/* =========================
   Script.js - Professional
   ========================= */

/* انتظر تحميل الصفحة بالكامل */
document.addEventListener("DOMContentLoaded", () => {

    /* ===== 1. زر الرجوع للأعلى ===== */
    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            backToTop?.classList.add("show");
        } else {
            backToTop?.classList.remove("show");
        }
    });

    backToTop?.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    /* ===== 2. القائمة المتجاوبة (Menu Toggle) ===== */
    const menuBtn = document.getElementById("menu-btn");
    const nav = document.querySelector("nav");

    menuBtn?.addEventListener("click", () => {
        nav.classList.toggle("active");
        menuBtn.classList.toggle("open");
    });

    /* ===== 3. تأثير الظهور عند التمرير ===== */
    const revealElements = document.querySelectorAll(".reveal");

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < windowHeight - 100) {
                el.classList.add("active");
            }
        });
    };

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

    /* ===== 4. التحقق من نموذج الاتصال ===== */
    const form = document.getElementById("contactForm");

    form?.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = form.querySelector("[name='name']").value.trim();
        const email = form.querySelector("[name='email']").value.trim();
        const message = form.querySelector("[name='message']").value.trim();

        if (!name || !email || !message) {
            alert(⚠️ المرجو ملء جميع الحقول");
      return;
        }

        if (!validateEmail(email)) {
            alert("❌ بريد إلكتروني غير صالح");
            return;
        }

        alert("✅ تم إرسال الرسالة بنجاح");
        form.reset();
    });

    /* ===== 5. سنة تلقائية في الفوتر ===== */
    const year = document.getElementById("year");
    if (year) {
        year.textContent = new Date().getFullYear();
    }

});

/* ===== دالة التحقق من الإيميل ===== */
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}
