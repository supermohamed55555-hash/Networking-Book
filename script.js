document.addEventListener('DOMContentLoaded', () => {

    // 1. Highlight Active Sidebar Link
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        } else {
            // Check for index.html edge case
            if (currentPath === '' && link.getAttribute('href') === 'index.html') {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        }
    });

    // 2. Add entrance animations to cards
    const cards = document.querySelectorAll('.content-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease-out';

        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * (index + 1));
    });

});

// 3. Mobile Sidebar Toggle
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const content = document.querySelector('.main-content');

    sidebar.classList.toggle('active');

    // Optional: dim content when sidebar is open on mobile
    if (window.innerWidth <= 900) {
        // Simple logic for overlapping
    }
}
// 4. Interactive Quiz Logic
const quizData = {
    "chapter1": [
        { explanation: "<strong>الإجابة الصحيحة هي 7 طبقات.</strong><br>نموذج OSI يتكون من 7 طبقات (Application, Presentation, Session, Transport, Network, Data Link, Physical) لتنظيم عملية الاتصال." },
        { explanation: "<strong>الإجابة الصحيحة هي Packet Switching.</strong><br>الإنترنت يعتمد على الـ Packet Switching حيث تُقسم البيانات لقطع صغيرة، والراوتر هو اللي بيوجه القطع دي." }
    ],
    "chapter2": [
        { explanation: "<strong>الإجابة الصحيحة هي الـ Hub.</strong><br>الـ Hub جهاز يعمل في الطبقة الأولى ولا يفهم العناوين، لذا يرسل البيانات لجميع المنافذ بلا تمييز." },
        { explanation: "<strong>الإجابة الصحيحة هي الـ Switch.</strong><br>السويتش يبني Switching Table ويربط الـ MAC Address بالبورت، فيرسل الداتا للمكان الصح بس." }
    ],
    "chapter3": [
        { explanation: "<strong>الإجابة الصحيحة هي Transmission Delay.</strong><br>هو الوقت اللازم لدفع البتات داخل اللينك، ويُحسب بـ L/R." },
        { explanation: "<strong>الإجابة الصحيحة هي Propagation Delay.</strong><br>هو الوقت اللي بتاخده الموجة عشان تمشي في السلك، ويُحسب بـ d/s (المسافة على السرعة)." }
    ],
    "chapter4": [
        { explanation: "<strong>الإجابة الصحيحة هي Traceroute.</strong><br>أداة Traceroute بتكتشف المسار عن طريق زيادة الـ TTL في كل محاولة لحد ما نوصل." },
        { explanation: "<strong>الإجابة الصحيحة هي Firewall.</strong><br>جدار الحماية هو اللي بيراقب ويفلتر الـ Traffic الداخل والخارج بناءً على قواعد أمان." }
    ],
    "chapter5": [
        { explanation: "<strong>الإجابة الصحيحة هي Stateless.</strong><br>الـ HTTP لا يتذكر الطلبات السابقة، وكل طلب منفصل تماماً عن اللي قبله." },
        { explanation: "<strong>الإجابة الصحيحة هي 200 OK.</strong><br>كود الـ 200 معناه الطلب تم بنجاح والسيرفر رد بالداتا المطلوبة." }
    ],
    "chapter6": [
        { explanation: "<strong>الإجابة الصحيحة هي DNS.</strong><br>الـ DNS هو 'دليل الهاتف' للإنترنت، بيحول الأسماء (google.com) لـ IP Addresses." },
        { explanation: "<strong>الإجابة الصحيحة هي Port 25.</strong><br>بروتوكول نقل الإيميلات SMTP بيشتغل دايماً على بورت 25." }
    ],
    "chapter7": [
        { explanation: "<strong>الإجابة الصحيحة هي Connectionless.</strong><br>الـ UDP بيبعت الداتا فوراً بدون 'Handshake' أو تضييع وقت في بناء اتصال." }
    ],
    "chapter8": [
        { explanation: "<strong>الإجابة الصحيحة هي 3-Way Handshake.</strong><br>الـ TCP بيعمل 3 خطوات (SYN -> SYN-ACK -> ACK) عشان يبدأ اتصال موثوق." },
        { explanation: "<strong>الإجابة الصحيحة هي Flow Control.</strong><br>دي وظيفة الـ TCP إنه يمنع السندر إنه يغرق الريسيفر بداتا أكتر من طاقته." }
    ],
    "chapter10": [
        { explanation: "<strong>الإجابة الصحيحة هي Network & Host IDs.</strong><br>الـ IP مقسم لجزئين، واحد بيقول إنت في أنهي شبكة، والتاني بيقول إنت أنهي جهاز فيهم." },
        { explanation: "<strong>الإجابة الصحيحة هي 32 bits.</strong><br>عنوان IPv4 بيتكون من 32 بت، متقسمة لـ 4 أجزاء (Octets)." }
    ],
    "chapter11": [
        { explanation: "<strong>الإجابة الصحيحة هي Dijkstra.</strong><br>خوارزمية ديكسترا هي اللي بنستخدمها في الـ Link StateRouting عشان نحسب أقصر طريق." }
    ],
    "chapter12": [
        { explanation: "<strong>الإجابة الصحيحة هي Handoff.</strong><br>عملية الـ Handoff بتضمن إن مكالمتك متقطعش لما تمشي من تغطية برج لبرج تاني." },
        { explanation: "<strong>الإجابة الصحيحة هي Frequency Reuse.</strong><br>بنعيد استخدام نفس الترددات في خلايا بعيدة عن بعض لزيادة سعة الشبكة بدون تداخل." }
    ],
    "chapter13": [
        { explanation: "<strong>الإجابة الصحيحة هي Ad-hoc Mode.</strong><br>في الـ Ad-hoc، الموبايلات بتكلم بعضها مباشرة 'Peer-to-Peer' بدون أي راوتر أو برج في النص." }
    ]
};

function checkAnswer(btn, index) {
    const card = btn.closest('.question-card');
    const correctIndex = parseInt(card.dataset.correct);
    const explanationBox = card.querySelector('.explanation-box');
    const buttons = card.querySelectorAll('.option-btn');

    // Auto-detect chapter from filename or data attribute
    let chapterId = btn.closest('.question-card').dataset.chapter || window.location.pathname.split('/').pop().replace('.html', '');

    // Mapping for exam hub consolidated categories
    if (chapterId === 'chapter56') chapterId = 'chapter5';
    if (chapterId === 'chapter78') chapterId = 'chapter7';
    if (chapterId === 'chapter1213') chapterId = 'chapter12';

    if (btn.classList.contains('disabled')) return;

    // Clear previous states
    buttons.forEach(b => b.classList.remove('correct', 'wrong', 'disabled'));
    buttons.forEach(b => b.classList.add('disabled'));

    if (index === correctIndex) {
        btn.classList.add('correct');
        const qIndex = card.dataset.qindex !== undefined ? parseInt(card.dataset.qindex) : Array.from(card.parentNode.querySelectorAll('.question-card')).indexOf(card);
        explanationBox.innerHTML = `${quizData[chapterId][qIndex]?.explanation || "No explanation available."}`;
        explanationBox.className = "explanation-box show correct-bg";
    } else {
        btn.classList.add('wrong');
        buttons[correctIndex].classList.add('correct');
        const qIndex = card.dataset.qindex !== undefined ? parseInt(card.dataset.qindex) : Array.from(card.parentNode.querySelectorAll('.question-card')).indexOf(card);
        explanationBox.innerHTML = `${quizData[chapterId][qIndex]?.explanation || "No explanation available."}`;
        explanationBox.className = "explanation-box show wrong-bg";
    }
}

function renderExam() {
    const container = document.getElementById('exam-container');
    if (!container) return;

    const questions = [
        // Ch 1
        { chapter: 'chapter1', qindex: 0, text: "How many layers are in the standard OSI model?", options: ["5 Layers", "7 Layers", "4 Layers", "10 Layers"], correct: 1 },
        { chapter: 'chapter1', qindex: 1, text: "Which approach does the internet use for moving data?", options: ["Circuit Switching", "Packet Switching", "Message Switching", "Direct Switching"], correct: 1 },
        // Ch 2
        { chapter: 'chapter2', qindex: 0, text: "Which Layer 1 device broadcasts incoming data to all available ports?", options: ["Hub", "Switch", "Bridge", "Router"], correct: 0 },
        { chapter: 'chapter2', qindex: 1, text: "Which device is 'intelligent' and uses MAC addresses for local forwarding?", options: ["Repeater", "Hub", "Switch", "Splitter"], correct: 2 },
        // Ch 3
        { chapter: 'chapter3', qindex: 0, text: "Which delay is calculated by L (Length) / R (Rate)?", options: ["Propagation", "Transmission", "Queuing", "Processing"], correct: 1 },
        { chapter: 'chapter3', qindex: 1, text: "Distance / Propagation Speed (d/s) calculates which delay?", options: ["Queuing", "Processing", "Transmission", "Propagation"], correct: 3 },
        // Ch 4
        { chapter: 'chapter4', qindex: 0, text: "Which tool discover the routers in the path to a destination?", options: ["Ping", "Dig", "Traceroute", "Ipconfig"], correct: 2 },
        { chapter: 'chapter4', qindex: 1, text: "Which system acts as a barrier to block unauthorized network traffic?", options: ["Firewall", "Gateway", "Modem", "Switch"], correct: 0 },
        // Ch 5
        { chapter: 'chapter5', qindex: 0, text: "HTTP is correctly defined as which type of protocol?", options: ["Persistent", "Stateful", "Stateless", "Connection-oriented"], correct: 2 },
        { chapter: 'chapter5', qindex: 1, text: "In HTTP, which status code indicates a successful request?", options: ["404", "500", "200", "302"], correct: 2 },
        // Ch 6
        { chapter: 'chapter6', qindex: 0, text: "Which protocol translates domain names to IP addresses?", options: ["DHCP", "DNS", "FTP", "SNMP"], correct: 1 },
        { chapter: 'chapter6', qindex: 1, text: "What is the standard port number for the SMTP protocol?", options: ["80", "443", "25", "53"], correct: 2 },
        // Ch 7
        { chapter: 'chapter7', qindex: 0, text: "Which of the following is a primary feature of UDP?", options: ["Three-way handshake", "Ordered delivery", "Connectionless", "Reliable transmission"], correct: 2 },
        // Ch 8
        { chapter: 'chapter8', qindex: 0, text: "TCP uses which process to establish a reliable connection?", options: ["Two-step verification", "3-Way Handshake", "Direct Link", "UDP Tunneling"], correct: 1 },
        { chapter: 'chapter8', qindex: 1, text: "Preventing the sender from overwhelming the receiver is known as?", options: ["Congestion Control", "Error Detection", "Flow Control", "Reliability"], correct: 2 },
        // Ch 10
        { chapter: 'chapter10', qindex: 0, text: "An IPv4 address is divided into which two main identifiers?", options: ["MAC & IP", "Source & Host", "Network & Host ID", "Internal & External"], correct: 2 },
        { chapter: 'chapter10', qindex: 1, text: "What is the total length of an IPv4 address in bits?", options: ["16 bits", "64 bits", "128 bits", "32 bits"], correct: 3 },
        // Ch 11
        { chapter: 'chapter11', qindex: 0, text: "Dijkstra's algorithm is commonly used in which type of routing?", options: ["Distance Vector", "Link State", "Hybrid", "Static"], correct: 1 },
        // Ch 12
        { chapter: 'chapter12', qindex: 0, text: "Moving from one cell to another without losing the connection is called?", options: ["Routing", "Multiplexing", "Handoff", "Roaming"], correct: 2 },
        { chapter: 'chapter12', qindex: 1, text: "Using the same frequencies in distant cells is known as?", options: ["Collision", "Frequency Reuse", "Noise", "Jamming"], correct: 1 },
        // Ch 13
        { chapter: 'chapter13', qindex: 0, text: "Which mode allows devices to communicate directly without an Access Point?", options: ["Infrastructure Mode", "Ad-hoc Mode", "Hybrid Mode", "Server Mode"], correct: 1 }
    ];

    container.innerHTML = questions.map((q, i) => `
        <div class="question-card" data-correct="${q.correct}" data-chapter="${q.chapter}" data-qindex="${q.qindex}" data-category="${q.chapter === 'chapter1' ? 'chapter1' : q.chapter === 'chapter2' ? 'chapter2' : q.chapter === 'chapter3' ? 'chapter3' : (q.chapter === 'chapter5' || q.chapter === 'chapter6') ? 'chapter56' : (q.chapter === 'chapter7' || q.chapter === 'chapter8') ? 'chapter78' : q.chapter === 'chapter10' ? 'chapter10' : 'chapter1213'}">
            <div class="question-text">${i + 1}. ${q.text}</div>
            <div class="options-container">
                ${q.options.map((opt, optIdx) => `
                    <button class="option-btn" onclick="checkAnswer(this, ${optIdx})">${String.fromCharCode(65 + optIdx)}) ${opt} <span></span></button>
                `).join('')}
            </div>
            <div class="explanation-box"></div>
        </div>
    `).join('');
}
