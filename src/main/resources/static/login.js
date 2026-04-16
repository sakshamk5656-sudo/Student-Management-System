document.addEventListener('DOMContentLoaded', () => {

    // Tab Switching Logic
    const tabs = document.querySelectorAll('.auth-tab');
    const forms = document.querySelectorAll('.auth-form');
    const errorMsg = document.getElementById('error-message');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all
            tabs.forEach(t => t.classList.remove('active'));
            forms.forEach(f => f.classList.remove('active'));
            errorMsg.style.display = 'none';

            // Add active class to clicked tab and corresponding form
            tab.classList.add('active');
            const targetForm = tab.getAttribute('data-tab') + '-form';
            document.getElementById(targetForm).classList.add('active');
        });
    });

    // Form Submission Logic
    const doLogin = async (username, password) => {
        errorMsg.style.display = 'none';
        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });

            if (response.ok) {
                const data = await response.json();
                
                // Store user session data in localStorage
                localStorage.setItem('userRole', data.role);
                localStorage.setItem('userIdentifier', data.identifier);
                if (data.name) localStorage.setItem('userName', data.name);

                // Redirect based on role
                if (data.role === 'TEACHER') {
                    window.location.href = 'teacher.html';
                } else if (data.role === 'STUDENT') {
                    window.location.href = 'student.html';
                }
            } else {
                errorMsg.textContent = "Invalid credentials. Please try again.";
                errorMsg.style.display = 'block';
            }
        } catch (error) {
            console.error("Login Error:", error);
            errorMsg.textContent = "Server error. Please try again later.";
            errorMsg.style.display = 'block';
        }
    };

    document.getElementById('student-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const roll = document.getElementById('student-roll').value.trim();
        const pass = document.getElementById('student-pass').value.trim();
        doLogin(roll, pass);
    });

    document.getElementById('teacher-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('teacher-user').value.trim();
        const pass = document.getElementById('teacher-pass').value.trim();
        doLogin(user, pass);
    });

    // If user is already logged in, redirect them
    const existingRole = localStorage.getItem('userRole');
    if (existingRole === 'TEACHER') window.location.href = 'teacher.html';
    if (existingRole === 'STUDENT') window.location.href = 'student.html';
});
