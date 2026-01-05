function toggleAuth() {
    const loginBox = document.getElementById('loginBox');
    const signupBox = document.getElementById('signupBox');
    loginBox.style.display = loginBox.style.display === 'none' ? 'block' : 'none';
    signupBox.style.display = signupBox.style.display === 'none' ? 'block' : 'none';
}

// Sign Up
document.getElementById('signupForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = {
        name: document.getElementById('newName').value,
        email: document.getElementById('newEmail').value,
        password: document.getElementById('newPassword').value
    };
    localStorage.setItem(user.email, JSON.stringify(user));
    alert("Account created! Please login.");
    toggleAuth();
});

// Login
document.getElementById('loginForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const pass = document.getElementById('loginPassword').value;
    const stored = JSON.parse(localStorage.getItem(email));

    if (stored && stored.password === pass) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('currentUser', stored.name);
        window.location.href = 'dashboard.html';
    } else {
        alert("Invalid credentials!");
    }
});