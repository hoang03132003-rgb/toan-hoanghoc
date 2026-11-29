// Dữ liệu kiến thức Toán cấp 2 (Mẫu đại diện, bạn có thể mở rộng thêm)
const mathData = {
    6: [
        {
            id: "6-1",
            title: "Tập hợp số tự nhiên",
            theory: "Tập hợp số tự nhiên ký hiệu là \( \mathbb{N} = \{0, 1, 2, 3, ...\} \).<br>Số tự nhiên khác 0 ký hiệu là \( \mathbb{N}^* \).<br>Mỗi số tự nhiên được biểu diễn bởi một điểm trên tia số.",
            example: "<b>Ví dụ:</b> Viết tập hợp A các số tự nhiên lớn hơn 3 và nhỏ hơn 8.<br><b>Lời giải:</b> \( A = \{4, 5, 6, 7\} \)"
        },
        {
            id: "6-2",
            title: "Phân số với tử và mẫu là số nguyên",
            theory: "Phân số \( \frac{a}{b} \) với \( a, b \in \mathbb{Z}, b \neq 0 \).<br>Hai phân số \( \frac{a}{b} \) và \( \frac{c}{d} \) bằng nhau nếu \( a \cdot d = b \cdot c \).",
            example: "<b>Ví dụ:</b> Tìm x biết \( \frac{x}{3} = \frac{4}{6} \).<br><b>Lời giải:</b> \( x \cdot 6 = 3 \cdot 4 \Rightarrow 6x = 12 \Rightarrow x = 2 \)."
        }
    ],
    7: [
        {
            id: "7-1",
            title: "Số hữu tỉ",
            theory: "Số hữu tỉ là số viết được dưới dạng phân số \( \frac{a}{b} \) với \( a, b \in \mathbb{Z}, b \neq 0 \).<br>Tập hợp số hữu tỉ ký hiệu là \( \mathbb{Q} \).",
            example: "<b>Ví dụ:</b> Sắp xếp các số hữu tỉ sau theo thứ tự tăng dần: \( \frac{-1}{2}, 0, \frac{2}{3} \).<br><b>Lời giải:</b> \( \frac{-1}{2} < 0 < \frac{2}{3} \)."
        },
        {
            id: "7-2",
            title: "Tam giác bằng nhau",
            theory: "Hai tam giác bằng nhau là hai tam giác có các cạnh tương ứng bằng nhau và các góc tương ứng bằng nhau.<br>Các trường hợp bằng nhau: c.c.c, c.g.c, g.c.g.",
            example: "<b>Ví dụ:</b> Nếu \( \Delta ABC = \Delta MNP \) thì \( AB = MN \), \( \widehat{A} = \widehat{M} \)."
        }
    ],
    8: [
        {
            id: "8-1",
            title: "Những hằng đẳng thức đáng nhớ",
            theory: "1. \( (A + B)^2 = A^2 + 2AB + B^2 \)<br>2. \( (A - B)^2 = A^2 - 2AB + B^2 \)<br>3. \( A^2 - B^2 = (A - B)(A + B) \)",
            example: "<b>Ví dụ:</b> Tính nhanh \( 101^2 \).<br><b>Lời giải:</b> \( 101^2 = (100 + 1)^2 = 100^2 + 2 \cdot 100 \cdot 1 + 1^2 = 10000 + 200 + 1 = 10201 \)."
        },
        {
            id: "8-2",
            title: "Diện tích đa giác",
            theory: "Diện tích hình chữ nhật: \( S = a \cdot b \).<br>Diện tích tam giác: \( S = \frac{1}{2} a \cdot h \).<br>Diện tích hình thang: \( S = \frac{(a + b) \cdot h}{2} \).",
            example: "<b>Ví dụ:</b> Tính diện tích tam giác có đáy 6cm và chiều cao 4cm.<br><b>Lời giải:</b> \( S = \frac{1}{2} \cdot 6 \cdot 4 = 12 \, (cm^2) \)."
        }
    ],
    9: [
        {
            id: "9-1",
            title: "Căn bậc hai số học",
            theory: "Với số dương \( a \), số \( \sqrt{a} \) được gọi là căn bậc hai số học của \( a \).<br>Số 0 cũng được coi là căn bậc hai số học của 0.<br>Điều kiện xác định: \( A \ge 0 \) để \( \sqrt{A} \) có nghĩa.",
            example: "<b>Ví dụ:</b> Tìm điều kiện của x để \( \sqrt{x - 3} \) có nghĩa.<br><b>Lời giải:</b> \( x - 3 \ge 0 \Leftrightarrow x \ge 3 \)."
        },
        {
            id: "9-2",
            title: "Hệ thức lượng trong tam giác vuông",
            theory: "Cho \( \Delta ABC \) vuông tại A, đường cao AH.<br>1. \( b^2 = a \cdot b' \), \( c^2 = a \cdot c' \)<br>2. \( h^2 = b' \cdot c' \)<br>3. \( a^2 = b^2 + c^2 \) (Định lý Pytago).",
            example: "<b>Ví dụ:</b> Tam giác vuông có hai cạnh góc vuông là 3cm và 4cm. Tính cạnh huyền.<br><b>Lời giải:</b> \( x = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5 \, (cm) \)."
        }
    ]
};

let currentGrade = null;

// Hàm chuyển đổi giữa các màn hình
function showSection(section, grade = null) {
    // Ẩn tất cả section
    document.querySelectorAll('main > section').forEach(sec => {
        sec.classList.remove('active-section');
        sec.classList.add('hidden-section');
    });

    // Cập nhật active cho nút nav
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    
    if (section === 'home') {
        document.getElementById('home-section').classList.remove('hidden-section');
        document.getElementById('home-section').classList.add('active-section');
        document.querySelector('button[onclick="showSection(\'home\')"]').classList.add('active');
    } 
    else if (section === 'grade') {
        currentGrade = grade;
        document.getElementById('grade-section').classList.remove('hidden-section');
        document.getElementById('grade-section').classList.add('active-section');
        document.querySelector(`button[onclick="showSection('grade', ${grade})"]`).classList.add('active');
        renderTopics(grade);
    }
}

// Hàm hiển thị danh sách chủ đề của một lớp
function renderTopics(grade) {
    document.getElementById('grade-title').innerText = `Chương trình Toán Lớp ${grade}`;
    const topicList = document.getElementById('topic-list');
    topicList.innerHTML = ''; // Xóa nội dung cũ

    const topics = mathData[grade];
    topics.forEach(topic => {
        const card = document.createElement('div');
        card.className = 'topic-card';
        card.innerHTML = `<h3>${topic.title}</h3><p>Nhấn để xem lý thuyết và bài tập...</p>`;
        card.onclick = () => showDetail(topic);
        topicList.appendChild(card);
    });
}

// Hàm hiển thị chi tiết một chủ đề
function showDetail(topic) {
    document.getElementById('grade-section').classList.remove('active-section');
    document.getElementById('grade-section').classList.add('hidden-section');
    
    const detailSection = document.getElementById('detail-section');
    detailSection.classList.remove('hidden-section');
    detailSection.classList.add('active-section');

    document.getElementById('detail-title').innerText = topic.title;
    document.getElementById('detail-theory').innerHTML = topic.theory;
    document.getElementById('detail-example').innerHTML = topic.example;

    // Gọi lại MathJax để render công thức toán học mới được thêm vào DOM
    if (window.MathJax) {
        MathJax.typesetPromise();
    }
}

// Hàm quay lại danh sách chủ đề
function goBack() {
    document.getElementById('detail-section').classList.remove('active-section');
    document.getElementById('detail-section').classList.add('hidden-section');
    
    document.getElementById('grade-section').classList.remove('hidden-section');
    document.getElementById('grade-section').classList.add('active-section');
}
