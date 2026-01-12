// ============= AUTH SYSTEM =============
class AuthManager {
    constructor() {
        this.modal = document.getElementById('auth-modal');
        this.loginForm = document.getElementById('login-form');
        this.registerForm = document.getElementById('register-form');
        this.messageEl = document.getElementById('auth-message');
        this.baseUrl = window.location.hostname === 'localhost' ? 'http://localhost:3000/api' : '/api';

        this.currentUser = JSON.parse(localStorage.getItem('user')) || null;
        this.token = localStorage.getItem('token') || null;

        this.init();
    }

    init() {
        this.updateUI();

        // Close modal on outside click
        if (this.modal) {
            this.modal.addEventListener('click', (e) => {
                if (e.target === this.modal) this.close();
            });
        }
    }

    toggle() {
        if (this.currentUser) {
            // If logged in, maybe go to profile profile or show logout menu
            // For now, let's just show a simple logout confirm
            if (confirm(`Logged in as ${this.currentUser.name}. Logout?`)) {
                this.logout();
            }
        } else {
            this.modal.classList.add('active');
        }
    }

    close() {
        this.modal.classList.remove('active');
        this.messageEl.style.display = 'none';
    }

    switchTab(tab) {
        document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
        document.querySelector(`.auth-tab[onclick*="${tab}"]`).classList.add('active');

        document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
        document.getElementById(`${tab}-form`).classList.add('active');
        this.messageEl.style.display = 'none';
    }

    async handleLogin(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        this.setMessage('Authenticating...', 'info');

        try {
            const res = await fetch(`${this.baseUrl}/auth/customer/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            const result = await res.json();

            if (result.success) {
                this.loginSuccess(result);
            } else {
                this.setMessage(result.message || 'Login failed', 'error');
            }
        } catch (error) {
            console.error(error);
            this.setMessage('Connection failed', 'error');
        }
    }

    async handleRegister(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        this.setMessage('Creating account...', 'info');

        try {
            const res = await fetch(`${this.baseUrl}/auth/customer/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            const result = await res.json();

            if (result.success) {
                this.loginSuccess(result);
            } else {
                this.setMessage(result.message || 'Registration failed', 'error');
            }
        } catch (error) {
            console.error(error);
            this.setMessage('Connection failed', 'error');
        }
    }

    loginSuccess(data) {
        this.token = data.token;
        this.currentUser = {
            id: data._id,
            name: data.name,
            email: data.email
        };

        localStorage.setItem('token', this.token);
        localStorage.setItem('user', JSON.stringify(this.currentUser));

        this.setMessage(`Welcome back, ${data.name}!`, 'success');
        this.updateUI();

        setTimeout(() => {
            this.close();
        }, 1500);
    }

    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        this.currentUser = null;
        this.token = null;
        this.updateUI();
        alert('You have been logged out.');
    }

    updateUI() {
        const trigger = document.querySelector('.account-trigger');
        if (!trigger) return;

        if (this.currentUser) {
            trigger.style.color = 'var(--primary-base)';
            trigger.innerHTML = `<span style="font-size: 0.8rem; margin-right: 5px; font-weight: bold;">${this.currentUser.name.split(' ')[0]}</span> 
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
            </svg>`;
        } else {
            trigger.style.color = 'var(--text-primary)';
            trigger.innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
            </svg>`;
        }
    }

    setMessage(msg, type) {
        this.messageEl.className = `auth-message ${type}`;
        this.messageEl.textContent = msg;
        this.messageEl.style.display = 'block';
    }
}
