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
      borderColor: '#2b43cc', /* Matching the premium blue dashboard theme */
      backgroundColor: 'rgba(43, 67, 204, 0.1)',
      tension: 0.3, /* Smooth lines */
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
      borderRadius: 6 /* Rounded bars */
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false
  }
});

// ==========================================================
// 🎯 3. ADD STUDENT MODAL POPUP INTERACTION LOGIC
// ==========================================================

// HTML elements-ai select செய்கிறோம்
const modal = document.getElementById('studentModal');
const addStudentBtn = document.querySelector('.header button:not(.primary)'); 
const closeModalBtn = document.getElementById('closeModal');
const cancelBtn = document.getElementById('cancelBtn');
const studentForm = document.getElementById('studentForm');

// "+ Add Student" button click panna popup open aagum
addStudentBtn.addEventListener('click', () => {
  modal.classList.add('open');
});

// Popup-ai close panni form-ai clear panna reusable function
const hideModal = () => {
  modal.classList.remove('open');
  studentForm.reset(); 
};

// Close 'X' mark matrum Cancel button clicks handle pannugirom
closeModalBtn.addEventListener('click', hideModal);
cancelBtn.addEventListener('click', hideModal);

// Popup pettiku veliya (dark background-la) click panna auto-close aagum
window.addEventListener('click', (e) => {
  if (e.target === modal) { 
    hideModal(); 
  }
});

// Form submit aagum podhu inputs-ai collect panni alert kaatugirom
studentForm.addEventListener('submit', (e) => {
  e.preventDefault(); // Page reload aavadhai thadukkum
  
  const name = document.getElementById('studentName').value;
  const grade = document.getElementById('studentGrade').value;
  const parent = document.getElementById('parentName').value;

  // Data success alert message show aagiradhu
  alert(`✨ Success! Student Added:\nName: ${name}\nGrade: ${grade}\nParent: ${parent}`);
  
  // Popup-ai close seigirom
  hideModal();
});