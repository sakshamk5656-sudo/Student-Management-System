document.addEventListener('DOMContentLoaded', () => {

    // Auth Check
    if (localStorage.getItem('userRole') !== 'STUDENT') {
        window.location.href = 'login.html';
        return;
    }

    const rollNumber = localStorage.getItem('userIdentifier');
    let studentData = null;
    let marksData = null;
    let attendanceData = null;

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
        });
    });

    // --- Data Fetching ---
    const fetchPersonalData = async () => {
        try {
            const [stdRes, mrkRes, attRes] = await Promise.all([
                fetch(`/api/students/${rollNumber}`),
                fetch(`/api/marks/${rollNumber}`),
                fetch(`/api/attendance/${rollNumber}`)
            ]);

            if (stdRes.ok) studentData = await stdRes.json();
            if (mrkRes.ok) marksData = await mrkRes.json();
            if (attRes.ok) attendanceData = await attRes.json();

            populateProfile();
            populateMarks();
            populateAttendance();

        } catch (e) {
            console.error("Error fetching student personal data:", e);
        }
    };

    const populateProfile = () => {
        if (!studentData) return;
        
        // Settings Layouts
        document.getElementById('topbar-name').textContent = studentData.name;
        document.getElementById('topbar-roll').textContent = studentData.rollNumber;
        document.getElementById('topbar-avatar').textContent = studentData.name.charAt(0);
        
        document.getElementById('profile-name').textContent = studentData.name;
        document.getElementById('profile-roll-course').textContent = `${studentData.rollNumber} | ${studentData.course} (Batch ${studentData.batch})`;
        document.getElementById('main-avatar').textContent = studentData.name.charAt(0);

        let sumMarks = 0, sumAtt = 0;
        let avgMarks = 0, avgAtt = 0;
        let grade = "F";

        if (marksData) {
            sumMarks = marksData.javaMarks + marksData.mathsMarks + marksData.physicsMarks + marksData.englishMarks + marksData.dsMarks;
            avgMarks = sumMarks / 5;
            
            if (avgMarks >= 90) grade = "A+";
            else if (avgMarks >= 80) grade = "A";
            else if (avgMarks >= 70) grade = "B";
            else if (avgMarks >= 60) grade = "C";
            else if (avgMarks >= 40) grade = "D";
        }

        if (attendanceData) {
            sumAtt = attendanceData.javaAtt + attendanceData.mathsAtt + attendanceData.physicsAtt + attendanceData.englishAtt + attendanceData.dsAtt;
            avgAtt = sumAtt / 5;
        }

        document.getElementById('profile-avg-marks').textContent = avgMarks.toFixed(1) + '%';
        document.getElementById('profile-avg-att').textContent = avgAtt.toFixed(1) + '%';
        document.getElementById('profile-grade').textContent = grade;
    };

    const getBarColor = (val, type) => {
        if (type === 'mark') {
            if (val >= 75) return 'var(--success)';
            if (val >= 40) return 'var(--warning)';
            return 'var(--danger)';
        } else {
            return val >= 75 ? 'var(--success)' : 'var(--danger)';
        }
    };

    const populateMarks = () => {
        const container = document.getElementById('marks-container');
        if (!marksData) {
            container.innerHTML = "<p>No marks data available.</p>";
            return;
        }

        const subjects = [
            { name: "Java Programming", val: marksData.javaMarks },
            { name: "Mathematics", val: marksData.mathsMarks },
            { name: "Physics", val: marksData.physicsMarks },
            { name: "English", val: marksData.englishMarks },
            { name: "Data Structures", val: marksData.dsMarks }
        ];

        let html = '<div class="marks-list">';
        subjects.forEach(sub => {
            html += `
                <div class="mark-item">
                    <div class="mark-info">
                        <span>${sub.name}</span>
                        <span>${sub.val}%</span>
                    </div>
                    <div class="progress-container">
                        <div class="progress-bar" style="width: ${sub.val}%; background-color: ${getBarColor(sub.val, 'mark')};"></div>
                    </div>
                </div>
            `;
        });
        html += '</div>';
        container.innerHTML = html;
    };

    const populateAttendance = () => {
        const container = document.getElementById('attendance-container');
        if (!attendanceData) {
            container.innerHTML = "<p>No attendance data available.</p>";
            return;
        }

        const subjects = [
            { name: "Java Programming", val: attendanceData.javaAtt },
            { name: "Mathematics", val: attendanceData.mathsAtt },
            { name: "Physics", val: attendanceData.physicsAtt },
            { name: "English", val: attendanceData.englishAtt },
            { name: "Data Structures", val: attendanceData.dsAtt }
        ];

        let html = '<div class="marks-list">';
        subjects.forEach(sub => {
            let statusBadge = sub.val >= 75 ? '<span class="badge badge-success">Sufficient</span>' : '<span class="badge badge-danger">Shortage</span>';
            html += `
                <div class="mark-item">
                    <div class="mark-info">
                        <span>${sub.name} ${statusBadge}</span>
                        <span>${sub.val}%</span>
                    </div>
                    <div class="progress-container">
                        <div class="progress-bar" style="width: ${sub.val}%; background-color: ${getBarColor(sub.val, 'att')};"></div>
                    </div>
                </div>
            `;
        });
        html += '</div>';
        container.innerHTML = html;
    };


    // --- Global Data Fetching ---
    const fetchGlobalData = async () => {
        try {
            const [fileRes, annRes] = await Promise.all([
                fetch('/api/files'),
                fetch('/api/announcements')
            ]);
            
            const files = await fileRes.json();
            const anns = (await annRes.json()).sort((a,b) => new Date(b.postedDate) - new Date(a.postedDate));

            renderFiles(files);
            renderAnnouncements(anns);
        } catch (e) {
            console.error("Error fetching global data:", e);
        }
    };

    const renderFiles = (files) => {
        const grid = document.getElementById('student-files-grid');
        grid.innerHTML = '';
        
        if (files.length === 0) {
            grid.innerHTML = '<p style="color: var(--text-secondary); grid-column: 1/-1;">No study materials uploaded yet.</p>';
            return;
        }

        files.forEach(f => {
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
                        <button class="btn btn-primary" style="width: 100%; justify-content: center" onclick="window.open('/api/files/download/${f.filePath}', '_blank')"><i class="fas fa-download"></i> Download</button>
                    </div>
                </div>
            `;
        });
    };

    const renderAnnouncements = (anns) => {
        const list = document.getElementById('student-ann-list');
        list.innerHTML = '';

        if(anns.length === 0){
             list.innerHTML = '<p style="color: var(--text-secondary);">No announcements currently.</p>';
             return;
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
                </div>
            `;
        });
    };

    // Run on load
    fetchPersonalData();
    fetchGlobalData();
});
