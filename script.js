// ---------------- Menu Switch ----------------
const menuLinks = document.querySelectorAll('.menu a');
const pages = document.querySelectorAll('.page');
menuLinks.forEach(link => {
  link.addEventListener('click', () => {
    menuLinks.forEach(a => a.classList.remove('active'));
    link.classList.add('active');
    pages.forEach(p => p.classList.remove('active'));
    document.getElementById(link.dataset.page).classList.add('active');
  });
});

// ---------------- Calendar ----------------
function updateCalendar() {
  const calendarSections = document.querySelectorAll('.calendar');
  const today = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const dateString = today.toLocaleDateString(undefined, options);
  calendarSections.forEach(section => {
    section.innerHTML = `📅 <b>${dateString}</b>`;
  });
}

// ---------------- Classes ----------------
let classesData = JSON.parse(localStorage.getItem('classesData')) || [
  { name: "IT311 - Web Development", students: 30 },
  { name: "IT312 - Database Systems", students: 28 },
  { name: "IT313 - Networking Fundamentals", students: 25 },
  { name: "IT314 - Cybersecurity", students: 20 },
];

function updateClassesGrid() {
  const grid = document.querySelector('.classes-grid');
  grid.innerHTML = '';
  classesData.forEach(c => {
    const div = document.createElement('div');
    div.classList.add('class-card');
    div.textContent = `${c.name} (${c.students} students)`;
    grid.appendChild(div);
  });
  document.querySelector('.classes-box').textContent = `${classesData.length} Classes`;
}
function saveClasses() {
  localStorage.setItem('classesData', JSON.stringify(classesData));
  updateClassesGrid();
}
document.getElementById('add-class-btn')?.addEventListener('click', () => {
  const name = document.getElementById('new-class-name').value.trim();
  const students = parseInt(document.getElementById('new-class-students').value);
  if(name && students){ classesData.push({name, students}); saveClasses(); document.getElementById('new-class-name').value=''; document.getElementById('new-class-students').value=''; }
});

// ---------------- Users ----------------
let usersData = JSON.parse(localStorage.getItem('usersData')) || [
  { name: "Juan Bisente", role: "Student" },
  { name: "Maria Cruz", role: "Student" },
  { name: "Dr. Santos", role: "Teacher" },
  { name: "Engr. Reyes", role: "Teacher" },
];
function updateUsersPanel() {
  const panel = document.querySelector('.user-panel');
  panel.innerHTML = '';
  usersData.forEach(u=>{
    const div=document.createElement('div');
    div.style.padding="10px"; div.style.margin="5px 0"; div.style.background="rgba(255,255,255,0.2)"; div.style.borderRadius="8px";
    div.textContent=`${u.name} (${u.role})`; panel.appendChild(div);
  });
  document.querySelector('.dashboard-box').textContent = `${usersData.length} Users`;
}
function saveUsers(){ localStorage.setItem('usersData', JSON.stringify(usersData)); updateUsersPanel(); }
document.getElementById('add-user-btn')?.addEventListener('click', ()=>{
  const name=document.getElementById('new-user-name').value.trim();
  const role=document.getElementById('new-user-role').value.trim();
  if(name && role){ usersData.push({name,role}); saveUsers(); document.getElementById('new-user-name').value=''; document.getElementById('new-user-role').value=''; }
});

// ---------------- Announcements ----------------
let announcementsData = JSON.parse(localStorage.getItem('announcementsData')) || [
  { message: "Welcome to the Oxford Dashboard!", date: new Date().toLocaleDateString() },
  { message: "IT311 Web Dev class starts on Monday.", date: new Date().toLocaleDateString() },
  { message: "Midterm exams start next week.", date: new Date().toLocaleDateString() },
];
function updateAnnouncements(){
  document.querySelectorAll('.announcement').forEach(section=>{
    const list = section.querySelector('.announcement-list');
    if(!list) return; list.innerHTML='';
    announcementsData.forEach(a=>{
      const div=document.createElement('div');
      div.innerHTML=`<b>${a.date}:</b> ${a.message}`;
      list.appendChild(div);
    });
  });
}
function saveAnnouncements(){ localStorage.setItem('announcementsData', JSON.stringify(announcementsData)); updateAnnouncements(); }
document.getElementById('add-announcement-btn')?.addEventListener('click', ()=>{
  const msg=document.getElementById('new-announcement').value.trim();
  if(msg){ announcementsData.push({message:msg,date:new Date().toLocaleDateString()}); saveAnnouncements(); document.getElementById('new-announcement').value=''; }
});

// ---------------- Initial Load ----------------
window.addEventListener('DOMContentLoaded', ()=>{
  updateCalendar();
  updateClassesGrid();
  updateUsersPanel();
  updateAnnouncements();
});
