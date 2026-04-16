document.addEventListener('DOMContentLoaded', () => {

    // Auth Check
    if (localStorage.getItem('userRole') !== 'TEACHER') {
        window.location.href = 'login.html';
        return;
    }

    // Logout logic
    document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.clear();
        window.location.href = 'login.html';
    });

    // Navigation logic
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const pageTitle = document.getElementById('page-title');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            link.classList.add('active');
            const targetId = link.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
            pageTitle.textContent = link.innerText.trim();

            refreshSectionData(targetId);
        });
    });

    // Modal Logic
    const modals = document.querySelectorAll('.modal-overlay');
    const closeBtns = document.querySelectorAll('.close-modal');
    closeBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            modals[index].classList.remove('active');
        });
    });
    window.addEventListener('click', (e) => {
        modals.forEach(m => {
            if (e.target === m) m.classList.remove('active');
        });
    });

    // --- State Management ---
    let allStudents = [];
    let allMarks = [];
    let allAttendance = [];

    const fetchAllData = async () => {
        try {
            const [stdRes, mrkRes, attRes] = await Promise.all([
                fetch('/api/students'),
                fetch('/api/marks'),
                fetch('/api/attendance')
            ]);
            allStudents = await stdRes.json();
            allMarks = await mrkRes.json();
            allAttendance = await attRes.json();

            updateDashboardStats();
            renderStudentsTable(allStudents);
            renderMarksTable();
            renderAttendanceTable();
        } catch (e) {
            console.error("Error fetching data:", e);
        }
    };

    // --- Dashboard Stats ---
    const updateDashboardStats = () => {
        document.getElementById('stat-total-students').textContent = allStudents.length;

        let passCount = 0;
        let totalAtt = 0;
        let attRecordsCount = 0;

        allMarks.forEach(m => {
            const avg = (m.javaMarks + m.mathsMarks + m.physicsMarks + m.englishMarks + m.dsMarks) / 5;
            if (avg >= 60) passCount++;
        });

        allAttendance.forEach(a => {
            const avg = (a.javaAtt + a.mathsAtt + a.physicsAtt + a.englishAtt + a.dsAtt) / 5;
            totalAtt += avg;
            attRecordsCount++;
        });

        document.getElementById('stat-passing-count').textContent = passCount;
        
        let avgAt = attRecordsCount > 0 ? (totalAtt / attRecordsCount).toFixed(1) : 0;
        document.getElementById('stat-avg-attendance').textContent = avgAt + '%';
    };

    // --- Students Section ---
    const renderStudentsTable = (data) => {
        const tbody = document.querySelector('#students-table tbody');
        tbody.innerHTML = '';
        data.forEach(s => {
            tbody.innerHTML += `
                <tr>
                    <td><strong>${s.rollNumber}</strong></td>
                    <td>${s.name}</td>
                    <td>${s.course}</td>
                    <td>${s.batch}</td>
                    <td class="actions">
                        <button class="btn btn-sm btn-edit" onclick="editStudent(${s.id})"><i class="fas fa-edit"></i> Edit</button>
                        <button class="btn btn-sm btn-delete" onclick="deleteStudent(${s.id})"><i class="fas fa-trash"></i> Delete</button>
                    </td>
                </tr>
            `;
        });
    };

    document.getElementById('search-students').addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = allStudents.filter(s => s.name.toLowerCase().includes(term) || s.rollNumber.toLowerCase().includes(term));
        renderStudentsTable(filtered);
    });

    document.getElementById('btn-add-student').addEventListener('click', () => {
        document.getElementById('student-form').reset();
        document.getElementById('stud-id').value = '';
        document.getElementById('student-modal-title').textContent = "Add Student";
        document.getElementById('student-modal').classList.add('active');
    });

    document.getElementById('student-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('stud-id').value;
        const studentObj = {
            rollNumber: document.getElementById('stud-roll').value,
            name: document.getElementById('stud-name').value,
            age: parseInt(document.getElementById('stud-age').value),
            course: document.getElementById('stud-course').value,
            email: document.getElementById('stud-email').value,
            batch: document.getElementById('stud-batch').value,
            password: document.getElementById('stud-pass').value
        };

        const method = id ? 'PUT' : 'POST';
        const url = id ? `/api/students/${id}` : '/api/students';

        await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(studentObj)
        });

        document.getElementById('student-modal').classList.remove('active');
        fetchAllData();
    });

    window.editStudent = (id) => {
        const s = allStudents.find(x => x.id === id);
        if(!s) return;
        document.getElementById('stud-id').value = s.id;
        document.getElementById('stud-roll').value = s.rollNumber;
        document.getElementById('stud-roll').readOnly = true; // don't allow changing roll after creation
        document.getElementById('stud-name').value = s.name;
        document.getElementById('stud-age').value = s.age;
        document.getElementById('stud-course').value = s.course;
        document.getElementById('stud-email').value = s.email;
        document.getElementById('stud-batch').value = s.batch;
        document.getElementById('stud-pass').value = '';
        document.getElementById('student-modal-title').textContent = "Edit Student";
        document.getElementById('student-modal').classList.add('active');
    };

    window.deleteStudent = async (id) => {
        if(confirm("Are you sure you want to delete this student and all their records?")) {
            await fetch(`/api/students/${id}`, { method: 'DELETE' });
            fetchAllData();
        }
    };


    // --- Marks & Attendance Section ---
    const getBadgeClass = (val, type) => {
        if(type === 'mark') return val >= 40 ? 'badge-success' : 'badge-danger';
        if(type === 'att') return val >= 75 ? 'badge-success' : 'badge-danger';
        return 'badge-info';
    };

    const renderMarksTable = () => {
        const tbody = document.querySelector('#marks-table tbody');
        tbody.innerHTML = '';
        allMarks.forEach(m => {
            const avg = (m.javaMarks + m.mathsMarks + m.physicsMarks + m.englishMarks + m.dsMarks) / 5;
            tbody.innerHTML += `
                <tr>
                    <td><strong>${m.studentRoll}</strong></td>
                    <td>${m.javaMarks}</td>
                    <td>${m.mathsMarks}</td>
                    <td>${m.physicsMarks}</td>
                    <td>${m.englishMarks}</td>
                    <td>${m.dsMarks}</td>
                    <td><span class="badge ${getBadgeClass(avg, 'mark')}">${avg.toFixed(1)}%</span></td>
                    <td>
                        <button class="btn btn-sm btn-edit" onclick="editRecords('${m.studentRoll}', 'marks')"><i class="fas fa-edit"></i> Edit</button>
                    </td>
                </tr>
            `;
        });
    };

    const renderAttendanceTable = () => {
        const tbody = document.querySelector('#attendance-table tbody');
        tbody.innerHTML = '';
        allAttendance.forEach(a => {
            const avg = (a.javaAtt + a.mathsAtt + a.physicsAtt + a.englishAtt + a.dsAtt) / 5;
            tbody.innerHTML += `
                <tr>
                    <td><strong>${a.studentRoll}</strong></td>
                    <td>${a.javaAtt}</td>
                    <td>${a.mathsAtt}</td>
                    <td>${a.physicsAtt}</td>
                    <td>${a.englishAtt}</td>
                    <td>${a.dsAtt}</td>
                    <td><span class="badge ${getBadgeClass(avg, 'att')}">${avg.toFixed(1)}%</span></td>
                    <td>
                        <button class="btn btn-sm btn-edit" onclick="editRecords('${a.studentRoll}', 'attendance')"><i class="fas fa-edit"></i> Edit</button>
                    </td>
                </tr>
            `;
        });
    };

    window.editRecords = (roll, type) => {
        document.getElementById('rec-roll').value = roll;
        document.getElementById('rec-type').value = type;
        document.getElementById('records-modal-title').textContent = type === 'marks' ? `Edit Marks - ${roll}` : `Edit Attendance - ${roll}`;

        let data = type === 'marks' ? allMarks.find(m => m.studentRoll === roll) : allAttendance.find(a => a.studentRoll === roll);
        
        if (data) {
            document.getElementById('rec-java').value = type === 'marks' ? data.javaMarks : data.javaAtt;
            document.getElementById('rec-maths').value = type === 'marks' ? data.mathsMarks : data.mathsAtt;
            document.getElementById('rec-physics').value = type === 'marks' ? data.physicsMarks : data.physicsAtt;
            document.getElementById('rec-english').value = type === 'marks' ? data.englishMarks : data.englishAtt;
            document.getElementById('rec-ds').value = type === 'marks' ? data.dsMarks : data.dsAtt;
        }

        document.getElementById('records-modal').classList.add('active');
    };

    document.getElementById('records-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const roll = document.getElementById('rec-roll').value;
        const type = document.getElementById('rec-type').value;

        const payload = {
            studentRoll: roll,
        };

        if (type === 'marks') {
            payload.javaMarks = parseInt(document.getElementById('rec-java').value);
            payload.mathsMarks = parseInt(document.getElementById('rec-maths').value);
            payload.physicsMarks = parseInt(document.getElementById('rec-physics').value);
            payload.englishMarks = parseInt(document.getElementById('rec-english').value);
            payload.dsMarks = parseInt(document.getElementById('rec-ds').value);
        } else {
            payload.javaAtt = parseInt(document.getElementById('rec-java').value);
            payload.mathsAtt = parseInt(document.getElementById('rec-maths').value);
            payload.physicsAtt = parseInt(document.getElementById('rec-physics').value);
            payload.englishAtt = parseInt(document.getElementById('rec-english').value);
            payload.dsAtt = parseInt(document.getElementById('rec-ds').value);
        }

        await fetch(`/api/${type}/${roll}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        document.getElementById('records-modal').classList.remove('active');
        fetchAllData();
    });


    // --- Files Section ---
    const fetchFiles = async () => {
        const res = await fetch('/api/files');
        const files = await res.json();
        const grid = document.getElementById('uploaded-files-grid');
        grid.innerHTML = '';
        
        if (files.length === 0) {
            grid.innerHTML = '<p style="color: var(--text-secondary); grid-column: 1/-1;">No files uploaded yet.</p>';
        }

        files.forEach(f => {
            const ext = f.fileName.split('.').pop();
            grid.innerHTML += `
                <div class="file-card">
                    <div class="file-icon"><i class="fas fa-file-alt"></i></div>
                    <div class="file-info">
                        <h4>${f.fileName}</h4>
                        <p><strong>Subject:</strong> ${f.subject}</p>
                        <p>${f.description}</p>
                        <p style="font-size: 11px; margin-top: 5px;">${new Date(f.uploadedDate).toLocaleDateString()}</p>
                    </div>
                    <div class="file-actions">
                        <button class="btn btn-sm btn-edit" style="flex:1" onclick="window.open('/api/files/download/${f.filePath}', '_blank')"><i class="fas fa-download"></i> Download</button>
                        <button class="btn btn-sm btn-delete" onclick="deleteFile(${f.id})"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
            `;
        });
    };

    document.getElementById('upload-file-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const fileInput = document.getElementById('file-input');
        if (fileInput.files.length === 0) return;

        const formData = new FormData();
        formData.append("file", fileInput.files[0]);
        formData.append("subject", document.getElementById('file-subject').value);
        formData.append("description", document.getElementById('file-desc').value);

        await fetch('/api/files', {
            method: 'POST',
            body: formData
        });

        document.getElementById('upload-file-form').reset();
        fetchFiles();
    });

    window.deleteFile = async (id) => {
        if(confirm("Are you sure you want to delete this file?")) {
            await fetch(`/api/files/${id}`, { method: 'DELETE' });
            fetchFiles();
        }
    };


    // --- Announcements Section ---
    const fetchAnnouncements = async () => {
        const res = await fetch('/api/announcements');
        let anns = await res.json();
        anns = anns.sort((a,b) => new Date(b.postedDate) - new Date(a.postedDate)); // Sort newest first
        
        const list = document.getElementById('teacher-ann-list');
        list.innerHTML = '';

        if(anns.length === 0){
             list.innerHTML = '<p style="color: var(--text-secondary);">No announcements posted yet.</p>';
        }

        anns.forEach(a => {
            let badgeColors = { 'info': 'badge-info', 'exam': 'badge-warning', 'holiday': 'badge-success', 'urgent': 'badge-danger' };
            list.innerHTML += `
                <div class="announcement-item">
                    <div class="ann-header">
                        <div class="ann-title">${a.title} <span class="badge ${badgeColors[a.type]}">${a.type.toUpperCase()}</span></div>
                        <div class="ann-date">${new Date(a.postedDate).toLocaleString()}</div>
                    </div>
                    <div class="ann-body">${a.body}</div>
                    <button class="btn btn-sm btn-delete" style="margin-top: 15px;" onclick="deleteAnnouncement(${a.id})">Delete</button>
                </div>
            `;
        });
    };

    document.getElementById('post-announcement-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const obj = {
            title: document.getElementById('ann-title').value,
            type: document.getElementById('ann-type').value,
            body: document.getElementById('ann-body').value
        };

        await fetch('/api/announcements', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(obj)
        });

        document.getElementById('post-announcement-form').reset();
        fetchAnnouncements();
    });

    window.deleteAnnouncement = async (id) => {
        if(confirm("Delete announcement?")) {
             await fetch(`/api/announcements/${id}`, { method: 'DELETE' });
             fetchAnnouncements();
        }
    };

    // Controller
    const refreshSectionData = (targetId) => {
        if (targetId === 'dashboard-section' || targetId === 'students-section' || targetId === 'marks-section' || targetId === 'attendance-section') {
            fetchAllData();
        } else if (targetId === 'files-section') {
            fetchFiles();
        } else if (targetId === 'announcements-section') {
            fetchAnnouncements();
        }
    };

    // Initial load
    fetchAllData();
});
