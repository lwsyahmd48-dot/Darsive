// عناصر الصفحة الأساسية
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);


// إظهار رسالة صغيرة
function showToast(message) {
    const toast = $("#toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}


// النافذة المنبثقة
function openModal(title, message) {
    $("#modalTitle").textContent = title;
    $("#modalText").textContent = message;
    $("#modalBackdrop").classList.add("show");
}

function closeModal() {
    $("#modalBackdrop").classList.remove("show");
}

$("#modalClose").addEventListener("click", closeModal);
$("#modalOk").addEventListener("click", closeModal);

$("#modalBackdrop").addEventListener("click", (event) => {
    if (event.target === $("#modalBackdrop")) {
        closeModal();
    }
});


// القائمة الجانبية
$("#menuBtn").addEventListener("click", () => {
    $("#sidebar").classList.toggle("mobile-open");
});

$$(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        $$(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

        $("#sidebar").classList.remove("mobile-open");
    });
});


// الوضع الليلي
function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const dark = document.body.classList.contains("dark-mode");

    $("#themeBtn").textContent = dark ? "☀" : "☾";
    $("#settingsThemeBtn").classList.toggle("on", dark);

    showToast(dark ? "تم تفعيل الوضع الليلي" : "تم تفعيل الوضع النهاري");
}

$("#themeBtn").addEventListener("click", toggleTheme);
$("#settingsThemeBtn").addEventListener("click", toggleTheme);


// الإشعارات
$("#notificationBtn").addEventListener("click", () => {
    $("#notificationPanel").classList.toggle("show");
});

document.addEventListener("click", (event) => {
    if (!event.target.closest(".notification-wrap")) {
        $("#notificationPanel").classList.remove("show");
    }
});

function updateNotificationCount() {
    const unread = $$(".notification-item.unread").length;

    $("#notificationCount").textContent = unread;
    $("#notificationCount").style.display = unread ? "grid" : "none";
}

$$(".notification-item").forEach(item => {
    item.addEventListener("click", () => {
        item.classList.remove("unread");
        updateNotificationCount();
        showToast("تم تحديد الإشعار كمقروء");
    });
});

$("#readAllBtn").addEventListener("click", () => {
    $$(".notification-item").forEach(item => {
        item.classList.remove("unread");
    });

    updateNotificationCount();
    showToast("تم تحديد جميع الإشعارات كمقروءة");
});

updateNotificationCount();


// اختيار المسار
$$(".choose-track").forEach(button => {
    button.addEventListener("click", () => {
        const track = button.dataset.track;

        if (track === "الطبي") {
            openModal(
                "المسار الطبي",
                "المواد المشتركة: اللغة العربية واللغة الإنجليزية والتاريخ. مادة التخصص: الفيزياء."
            );
        } else {
            openModal(
                "المسار الهندسي",
                "المواد المشتركة: اللغة العربية واللغة الإنجليزية والتاريخ. مادة التخصص: البرمجة."
            );
        }
    });
});


// الدروس
$$(".lesson-open").forEach(button => {
    button.addEventListener("click", () => {
        openModal(
            button.dataset.title,
            "هذه معاينة لدرس تعليمي في منصة Darsiva. يمكن إضافة محتوى الدرس والفيديو والملفات لاحقًا."
        );
    });
});


// الاختبارات
$$(".exam-open").forEach(button => {
    button.addEventListener("click", () => {
        openModal(
            "اختبار " + button.dataset.subject,
            "هذه واجهة اختبار تجريبية للعرض. لم تتم إضافة بنك أسئلة أو نظام تصحيح وحفظ درجات بعد."
        );
    });
});


// المكتبة الرقمية
$$(".library-tile").forEach(button => {
    button.addEventListener("click", () => {
        openModal(
            button.dataset.kind,
            "سيظهر هنا محتوى " + button.dataset.kind + " عند إضافة الملفات والمواد التعليمية."
        );
    });
});


// الحساب
$("#profileBtn").addEventListener("click", () => {
    $("#account").scrollIntoView({ behavior: "smooth" });
});

$("#editProfileBtn").addEventListener("click", () => {
    openModal(
        "حساب الطالب",
        "الاسم: هبة اللة . المرحلة: الصف الثاني الثانوي. نوع الحساب: حساب تجريبي."
    );
});


// تسجيل الخروج
$("#logoutBtn").addEventListener("click", () => {
    openModal(
        "تسجيل الخروج",
        "هذا حساب تجريبي للعرض، لذلك لا يوجد نظام تسجيل دخول حقيقي حاليًا."
    );
});


// البحث في الصفحة
$("#siteSearch").addEventListener("input", (event) => {
    const value = event.target.value.trim().toLowerCase();

    const items = $$(".track-card, .lesson-card, .exam-card, .achievement-card");

    items.forEach(item => {
        const text = item.textContent.toLowerCase();

        item.style.display = text.includes(value) ? "" : "none";
    });
});


// =====================================
// المساعد الذكي التجريبي
// =====================================


// إضافة رسالة إلى المحادثة
function addMessage(text, type) {
    const messages = $("#chatMessages");

    const message = document.createElement("div");
    message.className = "message " + type;

    const avatar = document.createElement("span");
    avatar.className = "message-avatar";
    avatar.textContent = type === "bot-message" ? "✧" : "م";

    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.textContent = text;

    message.appendChild(avatar);
    message.appendChild(bubble);

    messages.appendChild(message);

    messages.scrollTop = messages.scrollHeight;
}


// إجابات متنوعة حسب السؤال
function getAssistantReply(question) {

    const text = question.toLowerCase().trim();


    // الفيزياء: السرعة
    if (
        text.includes("سرعة") ||
        text.includes("السرعه") ||
        text.includes("متجهة")
    ) {
        return "السرعة القياسية هي المسافة المقطوعة خلال الزمن، وهي كمية قياسية. أما السرعة المتجهة فهي الإزاحة خلال الزمن، ولها مقدار واتجاه. مثال: 60 كم/ساعة سرعة قياسية، أما 60 كم/ساعة شرقًا فهي سرعة متجهة.";
    }


    // الفيزياء: القوة
    if (
        text.includes("قوة") ||
        text.includes("القوه") ||
        text.includes("نيوتن")
    ) {
        return "القوة مؤثر يمكنه تغيير حالة حركة الجسم أو اتجاهه أو شكله. وتقاس بوحدة النيوتن. وفق قانون نيوتن الثاني: القوة المحصلة = الكتلة × العجلة.";
    }


    // الفيزياء: الكثافة
    if (
        text.includes("كثافة") ||
        text.includes("الكثافه")
    ) {
        return "الكثافة هي كتلة وحدة الحجوم من المادة. نحسبها بقسمة الكتلة على الحجم: الكثافة = الكتلة ÷ الحجم. ووحدتها الشائعة كجم/م³.";
    }


    // الفيزياء: الطاقة
    if (
        text.includes("طاقة") ||
        text.includes("الطاقه")
    ) {
        return "الطاقة هي القدرة على بذل شغل أو إحداث تغيير. من صورها الطاقة الحركية وطاقة الوضع والطاقة الحرارية والكهربائية. وتُقاس الطاقة بوحدة الجول.";
    }


    // الفيزياء: قانون أوم
    if (
        text.includes("أوم") ||
        text.includes("اوم") ||
        text.includes("مقاومة") ||
        text.includes("تيار كهربائي")
    ) {
        return "قانون أوم يوضح العلاقة بين فرق الجهد وشدة التيار والمقاومة: فرق الجهد = شدة التيار × المقاومة. ويمكن كتابة العلاقة V = I × R.";
    }


    // الرياضيات: معادلة
    if (
        text.includes("معادلة") ||
        text.includes("حل المعادلة")
    ) {
        return "لحل المعادلة، نبدأ بتجميع الحدود المتشابهة، ثم ننقل الحدود التي تحتوي على المجهول إلى طرف والثوابت إلى الطرف الآخر، ونستخدم العمليات العكسية للوصول إلى قيمة المجهول. اكتب المعادلة نفسها لأساعدك في خطواتها.";
    }


    // الرياضيات: مساحة
    if (
        text.includes("مساحة") ||
        text.includes("المساحه")
    ) {
        return "قانون المساحة يختلف حسب الشكل: مساحة المستطيل = الطول × العرض، ومساحة المربع = الضلع × الضلع، ومساحة المثلث = نصف × القاعدة × الارتفاع. اذكر الشكل والأبعاد لأحدد القانون المناسب.";
    }


    // العربي: الجملة الاسمية
    if (
        text.includes("جملة اسمية") ||
        text.includes("الجمله الاسميه")
    ) {
        return "الجملة الاسمية هي الجملة التي تبدأ باسم، وتتكون غالبًا من مبتدأ وخبر. مثال: العلمُ نورٌ. كلمة العلم مبتدأ، وكلمة نور خبر.";
    }


    // العربي: الجملة الفعلية
    if (
        text.includes("جملة فعلية") ||
        text.includes("الجمله الفعليه")
    ) {
        return "الجملة الفعلية هي الجملة التي تبدأ بفعل، وتتكون في صورتها الأساسية من فعل وفاعل، وقد يأتي معها مفعول به. مثال: قرأ الطالب الدرس.";
    }


    // العربي: الممنوع من الصرف
    if (
        text.includes("ممنوع من الصرف") ||
        text.includes("الممنوع")
    ) {
        return "الممنوع من الصرف اسم لا يقبل التنوين، ويُجر بالفتحة بدلًا من الكسرة في حالات معينة. مثال: مررت بأحمدَ. وله أسباب متعددة، منها العلمية مع بعض الصفات أو الأوزان.";
    }


    // العربي: النحو
    if (
        text.includes("نحو") ||
        text.includes("إعراب") ||
        text.includes("اعراب")
    ) {
        return "الإعراب هو بيان موقع الكلمة في الجملة وحالتها الإعرابية. لفهم أي سؤال إعراب، حدد نوع الجملة أولًا، ثم ابحث عن الفعل والفاعل أو المبتدأ والخبر، وبعدها حدد علامة الإعراب.";
    }


    // الإنجليزي: although
    if (
        text.includes("although") ||
        text.includes("رغم") ||
        text.includes("بالرغم")
    ) {
        return "Although معناها: بالرغم من أن. نستخدمها لربط فكرتين بينهما تضاد أو مفارقة. مثال: Although it was raining, we went out. المعنى: بالرغم من أنها كانت تمطر، خرجنا.";
    }


    // الإنجليزي: because
    if (
        text.includes("because") ||
        text.includes("because of") ||
        text.includes("لأن")
    ) {
        return "Because معناها لأن، وتأتي بعدها جملة تحتوي على فاعل وفعل. أما Because of فيأتي بعدها اسم أو عبارة اسمية. مثال: I stayed home because I was tired.";
    }


    // الإنجليزي: المضارع البسيط
    if (
        text.includes("present simple") ||
        text.includes("المضارع البسيط")
    ) {
        return "نستخدم Present Simple للتعبير عن العادات والحقائق. مع I / You / We / They نستخدم الفعل في صورته الأساسية، ومع He / She / It نضيف غالبًا s أو es. مثال: She studies every day.";
    }


    // الإنجليزي: ترجمة
    if (
        text.includes("ترجم") ||
        text.includes("translation") ||
        text.includes("ترجمة")
    ) {
        return "لترجمة الجملة الإنجليزية، ابدأ بتحديد الفاعل والفعل، ثم افهم بقية الكلمات والعلاقات بينها. لا تترجم كل كلمة منفردة؛ حاول فهم المعنى الكامل أولًا. اكتب الجملة التي تريد ترجمتها وسنحللها معًا.";
    }


    // البرمجة: متغير
    if (
        text.includes("متغير") ||
        text.includes("variable")
    ) {
        return "المتغير Variable هو مكان مسمى نستخدمه لتخزين قيمة يمكن أن تتغير أثناء تشغيل البرنامج. مثال في JavaScript: let age = 16; هنا اسم المتغير age وقيمته 16.";
    }


    // البرمجة: HTML
    if (
        text.includes("html")
    ) {
        return "HTML هي لغة توصيف تُستخدم لبناء هيكل صفحات الويب. نستخدم عناصر مثل h1 للعناوين، وp للفقرات، وimg للصور، وa للروابط.";
    }


    // البرمجة: CSS
    if (
        text.includes("css")
    ) {
        return "CSS هي اللغة المسؤولة عن تنسيق صفحات الويب، مثل الألوان والخطوط والمسافات والأحجام وتوزيع العناصر. مثال: color لتغيير لون النص وbackground لتغيير الخلفية.";
    }


    // البرمجة: JavaScript
    if (
        text.includes("javascript") ||
        text.includes("جافاسكريبت") ||
        text.includes("جافا سكريبت")
    ) {
        return "JavaScript لغة برمجة تضيف التفاعل إلى صفحات الويب، مثل تشغيل الأزرار والتحقق من المدخلات وإظهار الرسائل وتحديث المحتوى دون إعادة تحميل الصفحة.";
    }


    // التاريخ: أكتوبر
    if (
        text.includes("أكتوبر") ||
        text.includes("اكتوبر") ||
        text.includes("1973")
    ) {
        return "حرب أكتوبر عام 1973 كانت حربًا خاضتها مصر وسوريا ضد إسرائيل. حقق الجيش المصري نجاحًا مهمًا بعبور قناة السويس وتحطيم خط بارليف، وأصبحت الحرب محطة بارزة في التاريخ المصري الحديث.";
    }


    // التاريخ: التاريخ كمادة
    if (
        text.includes("تاريخ") ||
        text.includes("التاريخ")
    ) {
        return "التاريخ يدرس أحداث الماضي وأسبابها ونتائجها. عند مذاكرة أي حدث تاريخي، حاول تقسيمه إلى: الأسباب، الأحداث، النتائج، والشخصيات المهمة.";
    }


    // المذاكرة
    if (
        text.includes("اذاكر") ||
        text.includes("المذاكرة") ||
        text.includes("مذاكرة") ||
        text.includes("كيف انظم وقتى") ||
        text.includes("اذاكر كام ساعة") ||
        text.includes("جدول مذاكرة")
    ) {
        return "ابدأ بتحديد هدف صغير وواضح للجلسة، ثم ذاكر جزءًا محددًا، وبعده اختبر نفسك من غير النظر إلى الكتاب. خذ استراحة قصيرة بين الجلسات، وراجع الأخطاء التي وقعت فيها.";
        return "لتنظيم وقتك ابدئى بتحديد المواد المطلوبة ثم وزعيها على ايام الاسبوع اختارى وقتا مناسبا لكل مادة وابدئى بالاصعب ثم الاسهل وخدى فترات راحة قصيرة والاهم حددى هدفا واحا لكل جلسة مذاكرة"
    }


    // الشكر والتحية
    if (
        text.includes("شكرا") ||
        text.includes("شكرًا")
    ) {
        return "العفو! يسعدني أن أساعدك في فهم دروسك. هل تريد تجربة سؤال آخر؟";
    }


    if (
        text.includes("السلام عليكم") ||
        text.includes("مرحبا") ||
        text.includes("أهلا") ||
        text.includes("اهلا") ||
        text.includes("هاى")
    ) {
        return "وعليكم السلام! أهلًا بك في مساعد Darsiva. اكتب سؤالك أو اسم المادة والموضوع الذي تريد فهمه.";
    }


    // إذا كان السؤال غير معروف
    return "فهمت أنك تسأل عن: " + question + ". أحتاج إلى تفاصيل أكثر حتى أساعدك بدقة. اكتب اسم المادة والدرس، أو أرسل نص السؤال كاملًا. أستطيع حاليًا الإجابة عن مجموعة من موضوعات الفيزياء والعربي والإنجليزي والبرمجة والتاريخ.";
}


// إرسال السؤال
function sendQuestion(question) {

    const cleanQuestion = question.trim();

    if (!cleanQuestion) {
        return;
    }

    addMessage(cleanQuestion, "user-message");

    const reply = getAssistantReply(cleanQuestion);

    setTimeout(() => {
        addMessage(reply, "bot-message");
    }, 350);
}


// إرسال من مربع الكتابة
$("#chatForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const input = $("#chatInput");
    const question = input.value;

    sendQuestion(question);

    input.value = "";
});


// الأسئلة المقترحة
$$(".suggestion").forEach(button => {
    button.addEventListener("click", () => {
        sendQuestion(button.dataset.question);
    });
});


// بدء محادثة جديدة
$("#clearChat").addEventListener("click", () => {

    $("#chatMessages").innerHTML = `
        <div class="message bot-message">
            <span class="message-avatar">✧</span>
            <div class="bubble">
                أهلًا بك من جديد! اكتب سؤالك وسأحاول مساعدتك.
            </div>
        </div>
    `;

    showToast("بدأت محادثة جديدة");
});


// رسالة البداية
console.log("Darsiva is ready!");
console.log("Home page loaded successfully.");
