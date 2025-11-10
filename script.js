document.addEventListener('DOMContentLoaded', function() {
  // DOM Elements
  const loginTab = document.getElementById('login-tab');
  const registerTab = document.getElementById('register-tab');
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const toggleFormLink = document.getElementById('toggle-form-link');
  const toggleFormText = document.getElementById('toggle-form-text');
  const notification = document.getElementById('notification');
  
  // Password fields
  const passwordInputs = document.querySelectorAll('input[type="password"]');
  const togglePasswordIcons = document.querySelectorAll('.toggle-password');
  const registerPassword = document.getElementById('register-password');
  const strengthBars = document.querySelectorAll('.strength-bar');
  
  // Tab switching
  loginTab.addEventListener('click', function(e) {
      e.preventDefault();
      switchToLogin();
  });
  
  registerTab.addEventListener('click', function(e) {
      e.preventDefault();
      switchToRegister();
  });
  
  toggleFormLink.addEventListener('click', function(e) {
      e.preventDefault();
      if (loginForm.classList.contains('active')) {
          switchToRegister();
      } else {
          switchToLogin();
      }
  });
  
  function switchToLogin() {
      loginTab.classList.add('active');
      registerTab.classList.remove('active');
      loginForm.classList.add('active');
      registerForm.classList.remove('active');
      toggleFormText.innerHTML = 'Don\'t have an account? <a href="#" id="toggle-form-link">Register here</a>';
  }
  
  function switchToRegister() {
      registerTab.classList.add('active');
      loginTab.classList.remove('active');
      registerForm.classList.add('active');
      loginForm.classList.remove('active');
      toggleFormText.innerHTML = 'Already have an account? <a href="#" id="toggle-form-link">Login here</a>';
  }
  
  // Toggle password visibility
  togglePasswordIcons.forEach(icon => {
      icon.addEventListener('click', function() {
          const targetId = this.getAttribute('data-target');
          const passwordInput = document.getElementById(targetId);
          
          if (passwordInput.type === 'password') {
              passwordInput.type = 'text';
              this.classList.remove('fa-eye');
              this.classList.add('fa-eye-slash');
          } else {
              passwordInput.type = 'password';
              this.classList.remove('fa-eye-slash');
              this.classList.add('fa-eye');
          }
      });
  });
  
  // Password strength indicator
  registerPassword.addEventListener('input', function() {
      const password = this.value;
      const strength = calculatePasswordStrength(password);
      updateStrengthIndicator(strength);
  });
  
  function calculatePasswordStrength(password) {
      let strength = 0;
      
      // Length check
      if (password.length > 0) strength += 1;
      if (password.length >= 8) strength += 1;
      
      // Complexity checks
      if (/[A-Z]/.test(password)) strength += 1;
      if (/[0-9]/.test(password)) strength += 1;
      if (/[^A-Za-z0-9]/.test(password)) strength += 1;
      
      return Math.min(strength, 3); // Max strength is 3 for our 3 bars
  }
  
  function updateStrengthIndicator(strength) {
      strengthBars.forEach((bar, index) => {
          if (index < strength) {
              bar.style.backgroundColor = getStrengthColor(strength);
              bar.style.width = '100%';
          } else {
              bar.style.backgroundColor = '#e9ecef';
              bar.style.width = '100%';
          }
      });
  }
  
  function getStrengthColor(strength) {
      switch(strength) {
          case 1: return '#ef233c'; // Weak (red)
          case 2: return '#f8961e'; // Medium (orange)
          case 3: return '#4cc9f0'; // Strong (blue)
          default: return '#e9ecef'; // Default (gray)
      }
  }
  
  // Form submission
  loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;
      
      // Simple validation
      if (!email || !password) {
          showNotification('Please fill in all fields', 'error');
          return;
      }
      
      // Simulate login process
      showNotification('Login successful! Redirecting...');
      setTimeout(() => {
          // In a real app, you would redirect or handle the login response
          console.log('Login attempt with:', { email, password });
      }, 1500);
  });
  
  registerForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('register-name').value;
      const email = document.getElementById('register-email').value;
      const password = document.getElementById('register-password').value;
      const confirmPassword = document.getElementById('register-confirm-password').value;
      const termsAgreed = document.getElementById('terms-agree').checked;
      
      // Validation
      if (!name || !email || !password || !confirmPassword) {
          showNotification('Please fill in all fields', 'error');
          return;
      }
      
      if (password !== confirmPassword) {
          showNotification('Passwords do not match', 'error');
          return;
      }
      
      if (!termsAgreed) {
          showNotification('You must agree to the terms', 'error');
          return;
      }
      
      // Simulate registration process
      showNotification('Registration successful! Welcome aboard.');
      setTimeout(() => {
          // In a real app, you would handle the registration response
          console.log('Registration attempt with:', { name, email, password });
          switchToLogin();
      }, 1500);
  });
  
  // Notification system
  function showNotification(message, type = 'success') {
      notification.textContent = message;
      notification.className = 'notification show';
      if (type === 'error') {
          notification.classList.add('error');
      } else {
          notification.classList.remove('error');
      }
      
      setTimeout(() => {
          notification.classList.remove('show');
      }, 3000);
  }
  
  // Social login buttons
  document.querySelectorAll('.social-btn').forEach(btn => {
      btn.addEventListener('click', function() {
          const service = this.classList.contains('google') ? 'Google' : 
                         this.classList.contains('facebook') ? 'Facebook' : 'Twitter';
          showNotification(`Redirecting to ${service} login...`);
          // In a real app, you would implement OAuth flow here
      });
  });
});
// Add to the DOM Elements section
const guestBtn = document.getElementById('guest-btn');

// Add this event listener with the others
guestBtn.addEventListener('click', function(e) {
    e.preventDefault();
    handleGuestAccess();
});

// Add this function to your existing JavaScript
function handleGuestAccess() {
    showNotification('Continuing as guest...');
    
    // Set guest flag in localStorage/sessionStorage
    localStorage.setItem('isGuest', 'true');
    
    // In a real app, you would:
    // 1. Set guest permissions
    // 2. Redirect to the main app with limited access
    // 3. Possibly show upgrade prompts
    
    setTimeout(() => {
        // This would be your redirect in a real app
        console.log('Guest access granted');
        // window.location.href = 'app.html';
    }, 1500);
}

// Add this check at the start of your JavaScript
// To detect if user is already authenticated or has guest access
function checkAuthStatus() {
    // In a real app, you would check:
    // 1. If user has valid session token
    // 2. If guest access is allowed
    // 3. Redirect accordingly
    
    // Example:
    // if (localStorage.getItem('authToken')) {
    //     window.location.href = 'dashboard.html';
    // } else if (localStorage.getItem('isGuest')) {
    //     window.location.href = 'app.html';
    // }
}

// Call this when the page loads
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
    // ... rest of your existing code
});