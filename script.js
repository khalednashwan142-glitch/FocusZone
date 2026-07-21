// قائمة الـ 10 صور الافتراضية المتاحة لتغييرها من الحساب
const avatarsList = [
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Green1",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Green2",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Green3",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Green4",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Green5",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Green6",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Green7",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Green8",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Green9",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Green10"
];

// عناصر صفحة الدخول والتحقق
const authScreen = document.getElementById('authScreen');
const appScreen = document.getElementById('appScreen');
const step1 = document.getElementById('step1');
const step2 = document.getElementById('step2');
const usernameInput = document.getElementById('usernameInput');
const emailInput = document.getElementById('emailInput');
const sendCodeBtn = document.getElementById('sendCodeBtn');
const verificationInput = document.getElementById('verificationInput');
const verifyBtn = document.getElementById('verifyBtn');

// عناصر الحساب والصور
const profileBtn = document.getElementById('profileBtn');
const userAvatar = document.getElementById('userAvatar');
const displayUsername = document.getElementById('displayUsername');
const avatarModal = document.getElementById('avatarModal');
const avatarsGrid = document.getElementById('avatarsGrid');
const closeModalBtn = document.getElementById('closeModalBtn');

// متغيرات بيانات المستخدم
let currentUsername = "";
let currentEmail = "";

// إرسال كود التحقق
sendCodeBtn.addEventListener('click', () => {
    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();

    if (username === "" || email === "") {
        alert("الرجاء إدخال اسم المستخدم والبريد الإلكتروني.");
        return;
    }

    currentUsername = username;
    currentEmail = email;

    // الانتقال لخطوة إدخال الكود (للتجربة الكود هو 1234)
    step1.classList.add('hidden');
    step2.classList.remove('hidden');
    alert("تم محاكاة إرسال الكود بريدك الإلكتروني. الكود التجريبي هو: 1234");
});

// التحقق من الكود والدخول للموقع
verifyBtn.addEventListener('click', () => {
    const code = verificationInput.value.trim();
    if (code === "1234") {
        authScreen.classList.add('hidden');
        appScreen.classList.remove('hidden');

        // تعيين الاسم والصورة الافتراضية الأولى
        displayUsername.textContent = currentUsername;
        userAvatar.src = avatarsList[0];
        
        // بناء شبكة الصور الـ 10
        buildAvatarsGrid();

        // تحديث الستريك عند الدخول
        updateStreak();
    } else {
        alert("كود التحقق غير صحيح! استخدم الكود التجريبي: 1234");
    }
});

// تعبئة الصور الـ 10 في القائمة المنبثقة
function buildAvatarsGrid() {
    avatarsGrid.innerHTML = "";
    avatarsList.forEach(url => {
        const img = document.createElement('img');
        img.src = url;
        img.addEventListener('click', () => {
            userAvatar.src = url;
            avatarModal.classList.add('hidden');
        });
        avatarsGrid.appendChild(img);
    });
}

// فتح وإغلاق نافذة اختيار الصور
profileBtn.addEventListener('click', () => {
    avatarModal.classList.remove('hidden');
});
closeModalBtn.addEventListener('click', () => {
    avatarModal.classList.add('hidden');
});

// نظام الستريك (Streak) يتجدد كل يوم دخول
function updateStreak() {
    let lastLogin = localStorage.getItem('focus_last_login');
    let streak = parseInt(localStorage.getItem('focus_streak')) || 0;
    const today = new Date().toDateString();

    if (lastLogin !== today) {
        // إذا كان اول دخول اليوم، نزيد الستريك يوم واحد
        streak += 1;
        localStorage.setItem('focus_streak', streak);
        localStorage.setItem('focus_last_login', today);
    }
    document.getElementById('streakCount').textContent = streak;
}

// نظام المؤقتات (التركيز والراحة)
const focusDurationSelect = document.getElementById('focusDurationSelect');
const focusTimerDisplay = document.getElementById('focusTimer');
const breakTimerDisplay = document.getElementById('breakTimer');
const startTimerBtn = document.getElementById('startTimerBtn');
const pauseTimerBtn = document.getElementById('pauseTimerBtn');
const resetTimerBtn = document.getElementById('resetTimerBtn');

let focusTimeLeft = parseInt(focusDurationSelect.value) * 60;
let breakTimeLeft = 300; // 5 دقائق راحة ثابتة افتراضياً
let timerInterval = null;
let isFocusMode = true; // للتبديل بين التركيز والراحة

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function updateTimerDisplays() {
    focusTimerDisplay.textContent = formatTime(focusTimeLeft);
    breakTimerDisplay.textContent = formatTime(breakTimeLeft);
}

focusDurationSelect.addEventListener('change', () => {
    if (!timerInterval) {
        focusTimeLeft = parseInt(focusDurationSelect.value) * 60;
        updateTimerDisplays();
    }
});

startTimerBtn.addEventListener('click', () => {
    if (timerInterval) return;

    timerInterval = setInterval(() => {
        if (isFocusMode) {
            if (focusTimeLeft > 0) {
                focusTimeLeft--;
            } else {
                alert('انتهى وقت التركيز! وقت الراحة بدأ.');
                isFocusMode = false;
            }
        } else {
            if (breakTimeLeft > 0) {
                breakTimeLeft--;
            } else {
                alert('انتهى وقت الراحة! عد للتركيز.');
                isFocusMode = true;
                focusTimeLeft = parseInt(focusDurationSelect.value) * 60;
                breakTimeLeft = 300;
            }
        }
        updateTimerDisplays();
    }, 1000);
});

pauseTimerBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
});

resetTimerBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    isFocusMode = true;
    focusTimeLeft = parseInt(focusDurationSelect.value) * 60;
    breakTimeLeft = 300;
    updateTimerDisplays();
});

// أصوات الخلفية (مطر، رياح، حطب، موج)
const soundBtns = document.querySelectorAll('.sound-btn');
const audioPlayer = document.getElementById('audioPlayer');

// روابط تجريبية للأصوات من مصادر مفتوحة
const soundUrls = {
    rain: "https://actions.google.com/sounds/v1/weather/rain_heavy_loud.ogg",
    wind: "https://actions.google.com/sounds/v1/weather/wind_heavy.ogg",
    fire: "https://actions.google.com/sounds/v1/ambiences/campfire.ogg",
    waves: "https://actions.google.com/sounds/v1/water/waves_ocean.ogg"
};

soundBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const soundType = btn.getAttribute('data-sound');
        
        if (btn.classList.contains('active')) {
            audioPlayer.pause();
            btn.classList.remove('active');
        } else {
            soundBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            audioPlayer.src = soundUrls[soundType];
            audioPlayer.play().catch(e => console.log("الصوت يتطلب تفاعل مستخدم أو غير مدعوم بالمتصفح محلياً"));
        }
    });
});

// تفاعل أزرار الفوتر السفلي (الهيلب، الكونتاكت، البرايفسي)
document.getElementById('helpLink').addEventListener('click', (e) => {
    e.preventDefault();
    alert("قسم المساعدة (Help): هذا الموقع يساعدك على تنظيم أوقات تركيزك مع أصوات استرخاء ونظام تتبع أيام الستريك.");
});

document.getElementById('contactLink').addEventListener('click', (e) => {
    e.preventDefault();
    alert("تواصل معنا (Contact): يمكنك مراسلتنا عبر البريد الإلكتروني support@focuszone.local");
});

document.getElementById('privacyLink').addEventListener('click', (e) => {
    e.preventDefault();
    alert("سياسة الخصوصية (Privacy & Policy): نحن نحافظ على سرية بياناتك ولا نشارك بريدك الإلكتروني مع أي طرف ثالث.");
});

// تهيئة أولية لعرض المؤقتات
updateTimerDisplays();