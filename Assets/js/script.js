
// ==========================================================
// 📈 1. ATTENDANCE CHART (LINE CHART)
// ==========================================================

const ctx1 = document.getElementById('attendanceChart');

new Chart(ctx1, {
  type: 'line',
  data: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [{
      label: 'Attendance %',
      data: [50, 55, 75, 65, 80, 70, 90],
      borderColor: '#2b43cc',
      backgroundColor: 'rgba(43, 67, 204, 0.1)',
      tension: 0.3,
      fill: true
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false
  }
});

// ==========================================================
// 📊 2. FEE COLLECTION CHART (BAR CHART)
// ==========================================================

const ctx2 = document.getElementById('feeChart');

new Chart(ctx2, {
  type: 'bar',
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [{
      label: 'Fees Collected',
      data: [40, 70, 60, 50, 90, 55],
      backgroundColor: '#7e89d8',
      borderRadius: 6
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false
  }
});

// ==========================================================
// ⏰ 3. REAL TIME CLOCK
// ==========================================================

function updateClock() {

  const now = new Date();

  const time = now.toLocaleTimeString();

  document.getElementById("clock").innerText = time;
}

setInterval(updateClock, 1000);

updateClock();

// ==========================================================
// 🔍 4. SEARCH FUNCTION
// ==========================================================

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {

  const value = searchInput.value.toLowerCase();

  const activityItems = document.querySelectorAll(".activity-item");

  activityItems.forEach((item) => {

    const text = item.innerText.toLowerCase();

    if (text.includes(value)) {

      item.style.display = "block";

    } else {

      item.style.display = "none";

    }

  });

});

// ==========================================================
// 🌙 5. DARK MODE
// ==========================================================

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("dark-mode");

});

// ==========================================================
// 🎯 6. MODAL + ADD STUDENT FUNCTION
// ==========================================================

const modal = document.getElementById('studentModal');

const addStudentBtn = document.getElementById('addStudentBtn');

const closeModalBtn = document.getElementById('closeModal');

const cancelBtn = document.getElementById('cancelBtn');

const studentForm = document.getElementById('studentForm');

const studentCount = document.getElementById("studentCount");

const toast = document.getElementById("toast");

let count = 1250;

// ==========================================================
// OPEN MODAL
// ==========================================================

addStudentBtn.addEventListener('click', () => {

  modal.classList.add('open');

});

// ==========================================================
// CLOSE MODAL
// ==========================================================

const hideModal = () => {

  modal.classList.remove('open');

  studentForm.reset();

};

closeModalBtn.addEventListener('click', hideModal);

cancelBtn.addEventListener('click', hideModal);

// ==========================================================
// CLICK OUTSIDE MODAL CLOSE
// ==========================================================

window.addEventListener('click', (e) => {

  if (e.target === modal) {

    hideModal();

  }

});

// ==========================================================
// FORM SUBMIT
// ==========================================================

studentForm.addEventListener('submit', (e) => {

  e.preventDefault();

  const name = document.getElementById('studentName').value;

  const grade = document.getElementById('studentGrade').value;

  const parent = document.getElementById('parentName').value;

  // ==========================================================
  // STUDENT COUNT UPDATE
  // ==========================================================

  count++;

  studentCount.innerText = count;

  // ==========================================================
  // SAVE TO LOCAL STORAGE
  // ==========================================================

  const studentData = {

    name: name,

    grade: grade,

    parent: parent

  };

  localStorage.setItem("student", JSON.stringify(studentData));

  // ==========================================================
  // TOAST MESSAGE
  // ==========================================================

  toast.style.display = "block";

  setTimeout(() => {

    toast.style.display = "none";

  }, 3000);

  // ==========================================================
  // SUCCESS ALERT
  // ==========================================================

  alert(
    `✨ Student Added Successfully!\n\nName: ${name}\nGrade: ${grade}\nParent: ${parent}`
  );

  // ==========================================================
  // CLOSE MODAL
  // ==========================================================

  hideModal();

});

// ==========================================================
// ✅ APPROVAL SYSTEM
// ==========================================================

const approveButtons = document.querySelectorAll(".approve");

const rejectButtons = document.querySelectorAll(".reject");

const approvalToast = document.getElementById("approvalToast");

// ==========================================================
// TOAST FUNCTION
// ==========================================================

function showToast(message, color){

  approvalToast.innerText = message;

  approvalToast.style.background = color;

  approvalToast.style.display = "block";

  setTimeout(() => {

    approvalToast.style.display = "none";

  }, 3000);

}

// ==========================================================
// APPROVE BUTTON
// ==========================================================

approveButtons.forEach((button) => {

  button.addEventListener("click", () => {

    const approvalBox = button.closest(".approval-box");

    const userName =
      approvalBox.querySelector("h4").innerText;

    // STATUS TEXT

    const status = document.createElement("p");

    status.innerText = "✅ Approved";

    status.classList.add("status-approved");

    approvalBox.appendChild(status);

    // DISABLE BUTTONS

    approvalBox.querySelector(".btn-group").remove();

    // TOAST MESSAGE

    showToast(`${userName} Approved`, "#059669");

    // SAVE HISTORY

    saveApprovalHistory(userName, "Approved");

    // AUTO REMOVE

    setTimeout(() => {

      approvalBox.remove();

    }, 2000);

  });

});

// ==========================================================
// REJECT BUTTON
// ==========================================================

rejectButtons.forEach((button) => {

  button.addEventListener("click", () => {

    const approvalBox = button.closest(".approval-box");

    const userName =
      approvalBox.querySelector("h4").innerText;

    // STATUS TEXT

    const status = document.createElement("p");

    status.innerText = "❌ Rejected";

    status.classList.add("status-rejected");

    approvalBox.appendChild(status);

    // REMOVE BUTTONS

    approvalBox.querySelector(".btn-group").remove();

    // TOAST MESSAGE

    showToast(`${userName} Rejected`, "#ef4444");

    // SAVE HISTORY

    saveApprovalHistory(userName, "Rejected");

    // AUTO REMOVE

    setTimeout(() => {

      approvalBox.remove();

    }, 2000);

  });

});

// ==========================================================
// SAVE APPROVAL HISTORY
// ==========================================================

function saveApprovalHistory(name, status){

  let history =
    JSON.parse(localStorage.getItem("approvalHistory"))
    || [];

  history.push({

    name: name,

    status: status,

    time: new Date().toLocaleString()

  });

  localStorage.setItem(
    "approvalHistory",
    JSON.stringify(history)
  );

}
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", function () {

    const confirmLogout = confirm("Are you sure you want to logout?");

    if(confirmLogout){
        window.location.href = "login.html";
    }

});

