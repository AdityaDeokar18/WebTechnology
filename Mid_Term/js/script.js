let questions = [];
let deleteIndex = null;
let editIndex = null;

function toggleOptions() {
    const type = document.getElementById("questionType").value;
    const optionsSection = document.getElementById("mcqOptions");
    const correctAnswer = document.getElementById("correctAnswer");

    if (type === "true_false") {
        optionsSection.style.display = "none";
        correctAnswer.innerHTML = `
            <option value="">Select correct answer</option>
            <option value="True">True</option>
            <option value="False">False</option>
        `;
    } else {
        optionsSection.style.display = "block";
        correctAnswer.innerHTML = `
            <option value="">Select correct answer</option>
            <option value="A">Option A</option>
            <option value="B">Option B</option>
            <option value="C">Option C</option>
            <option value="D">Option D</option>
        `;
    }
}

function addQuestion() {
    const title = document.getElementById("quizTitle").value.trim();
    const subject = document.getElementById("quizSubject").value.trim();
    const text = document.getElementById("questionText").value.trim();
    const type = document.getElementById("questionType").value;
    const marks = document.getElementById("marks").value;
    const correct = document.getElementById("correctAnswer").value;

    if (!title || !subject || !text || !marks || !correct) {
        alert("Please fill all required fields.");
        return;
    }

    let question = {
        title,
        subject,
        text,
        type,
        marks: Number(marks),
        correct
    };

    if (type === "mcq") {
        question.optionA = document.getElementById("optionA").value.trim();
        question.optionB = document.getElementById("optionB").value.trim();
        question.optionC = document.getElementById("optionC").value.trim();
        question.optionD = document.getElementById("optionD").value.trim();

        if (!question.optionA || !question.optionB ||
            !question.optionC || !question.optionD) {
            alert("Please enter all four options.");
            return;
        }
    }

    if (editIndex !== null) {
        questions[editIndex] = question;
        editIndex = null;
    } else {
        questions.push(question);
    }

    renderTable();
    clearQuestionFields();
}

function renderTable() {
    const tbody = document.getElementById("questionTableBody");
    const count = document.getElementById("questionCount");

    count.textContent = `${questions.length} Question${questions.length !== 1 ? "s" : ""}`;

    if (questions.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="empty-state">No questions added yet.</td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = questions.map((q, index) => {
        let options = q.type === "mcq"
            ? "A, B, C, D"
            : "True, False";

        return `
            <tr>
                <td class="question-cell">${escapeHTML(q.text)}</td>
                <td>
                    <span class="type-badge">
                        ${q.type === "mcq" ? "MCQ" : "True / False"}
                    </span>
                </td>
                <td>${q.marks}</td>
                <td class="options-text">${options}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit-btn" onclick="editQuestion(${index})">
                            Edit
                        </button>
                        <button class="action-btn delete-btn" onclick="openDeleteModal(${index})">
                            Delete
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join("");
}

function editQuestion(index) {
    const q = questions[index];

    document.getElementById("quizTitle").value = q.title;
    document.getElementById("quizSubject").value = q.subject;
    document.getElementById("questionText").value = q.text;
    document.getElementById("questionType").value = q.type;
    document.getElementById("marks").value = q.marks;

    toggleOptions();

    document.getElementById("correctAnswer").value = q.correct;

    if (q.type === "mcq") {
        document.getElementById("optionA").value = q.optionA;
        document.getElementById("optionB").value = q.optionB;
        document.getElementById("optionC").value = q.optionC;
        document.getElementById("optionD").value = q.optionD;
    }

    editIndex = index;
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function openDeleteModal(index) {
    deleteIndex = index;
    document.getElementById("deleteModal").classList.add("show");
}

function closeDeleteModal() {
    deleteIndex = null;
    document.getElementById("deleteModal").classList.remove("show");
}

function confirmDelete() {
    if (deleteIndex !== null) {
        questions.splice(deleteIndex, 1);
        renderTable();
        closeDeleteModal();
    }
}

function previewQuiz() {
    if (questions.length === 0) {
        alert("Please add at least one question before previewing.");
        return;
    }

    const title = document.getElementById("quizTitle").value ||
                  questions[0].title;

    const subject = document.getElementById("quizSubject").value ||
                    questions[0].subject;

    document.getElementById("previewTitle").textContent = title;
    document.getElementById("previewSubject").textContent = subject;
    document.getElementById("previewCount").textContent = questions.length;

    const totalMarks = questions.reduce((sum, q) => sum + Number(q.marks), 0);
    document.getElementById("previewMarks").textContent = totalMarks;

    const container = document.getElementById("previewQuestions");

    container.innerHTML = questions.map((q, index) => {
        let optionsHTML = "";

        if (q.type === "mcq") {
            optionsHTML = `
                <label class="preview-option">○ ${escapeHTML(q.optionA)}</label>
                <label class="preview-option">○ ${escapeHTML(q.optionB)}</label>
                <label class="preview-option">○ ${escapeHTML(q.optionC)}</label>
                <label class="preview-option">○ ${escapeHTML(q.optionD)}</label>
            `;
        } else {
            optionsHTML = `
                <label class="preview-option">○ True</label>
                <label class="preview-option">○ False</label>
            `;
        }

        return `
            <div class="preview-question">
                <div class="preview-question-title">
                    ${index + 1}. ${escapeHTML(q.text)}
                </div>
                ${optionsHTML}
                <div class="preview-question-marks">
                    Marks: ${q.marks}
                </div>
            </div>
        `;
    }).join("");

    document.getElementById("previewModal").classList.add("show");
}

function closePreview() {
    document.getElementById("previewModal").classList.remove("show");
}

function clearQuestionFields() {
    document.getElementById("questionText").value = "";
    document.getElementById("marks").value = "";
    document.getElementById("correctAnswer").value = "";

    document.getElementById("optionA").value = "";
    document.getElementById("optionB").value = "";
    document.getElementById("optionC").value = "";
    document.getElementById("optionD").value = "";

    editIndex = null;
}

function escapeHTML(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

window.onclick = function(event) {
    const previewModal = document.getElementById("previewModal");
    const deleteModal = document.getElementById("deleteModal");

    if (event.target === previewModal) {
        closePreview();
    }

    if (event.target === deleteModal) {
        closeDeleteModal();
    }
};

toggleOptions();
