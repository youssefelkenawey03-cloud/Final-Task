// 1. زر رسالة الترحيب (المتطلب الأساسي)
const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");

welcomeBtn.addEventListener("click", function () {
    const message = "أهلاً ومرحباً بك في صفحتي البحثية! نتمنى لك قراءة ممتعة ومفيدة.";
    
    // عرض الرسالة داخل الصفحة
    welcomeMessage.textContent = message;
    
    // إظهار نافذة منبثقة (Alert)
    alert(message);
});

// 2. زر تغيير لون الخلفية (لمسة تفاعلية اختيارية)
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");
});

// 3. زر إظهار وإخفاء قسم المراجع (لمسة تفاعلية اختيارية)
const toggleBtn = document.getElementById("toggleBtn");
const referencesSection = document.getElementById("referencesSection");

toggleBtn.addEventListener("click", function () {
    if (referencesSection.style.display === "none") {
        referencesSection.style.display = "block";
    } else {
        referencesSection.style.display = "none";
    }
});