// Dashboard Functionality

document.addEventListener('DOMContentLoaded', function() {
  // Mobile Menu Toggle
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', function() {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Sidebar Toggle for Mobile
  const sidebar = document.querySelector('aside');
  const sidebarToggle = document.querySelector('[data-sidebar-toggle]');
  
  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', function() {
      sidebar.classList.toggle('active');
    });
  }

  // Close Mobile Menu when clicking a link
  const sidebarLinks = document.querySelectorAll('.sidebar-link');
  sidebarLinks.forEach(link => {
    link.addEventListener('click', function() {
      if (window.innerWidth < 1024 && sidebar) {
        sidebar.classList.remove('active');
      }
      // Mark as active
      sidebarLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Active Link based on current URL
  const currentPath = window.location.pathname;
  sidebarLinks.forEach(link => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    }
  });

  // Toggle Switch Functionality
  const toggleSwitches = document.querySelectorAll('.toggle-switch');
  toggleSwitches.forEach(toggle => {
    toggle.addEventListener('click', function(e) {
      e.preventDefault();
      const isActive = this.classList.contains('bg-blue-600');
      
      if (isActive) {
        this.classList.remove('bg-blue-600');
        this.style.backgroundColor = '';
        const circle = this.querySelector('.toggle-circle');
        circle.style.transform = 'translateX(0)';
      } else {
        this.classList.add('bg-blue-600');
        const circle = this.querySelector('.toggle-circle');
        circle.style.transform = 'translateX(24px)';
      }
    });
  });

  // Dropdown Menu
  const dropdownButtons = document.querySelectorAll('[data-dropdown-toggle]');
  dropdownButtons.forEach(button => {
    button.addEventListener('click', function() {
      const dropdownId = this.getAttribute('data-dropdown-toggle');
      const dropdown = document.getElementById(dropdownId);
      
      if (dropdown) {
        dropdown.classList.toggle('hidden');
      }
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', function(event) {
    const dropdowns = document.querySelectorAll('[data-dropdown]');
    dropdowns.forEach(dropdown => {
      if (!dropdown.contains(event.target)) {
        const menu = dropdown.querySelector('[data-dropdown-menu]');
        if (menu) {
          menu.classList.add('hidden');
        }
      }
    });
  });

  // Smooth Scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Responsive Sidebar
  window.addEventListener('resize', debounce(function() {
    if (window.innerWidth >= 1024) {
      if (sidebar) {
        sidebar.classList.remove('hidden');
        sidebar.classList.remove('active');
      }
    }
  }, 250));

  // Form Validation
  const forms = document.querySelectorAll('form[data-validate]');
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      if (!validateForm(this)) {
        e.preventDefault();
      }
    });
  });

  // Initialize Tooltips
  initTooltips();

  // Initialize Notifications
  initNotifications();
});

// Utility Functions
function debounce(func, delay) {
  let timeout;
  return function() {
    const context = this;
    const args = arguments;
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(context, args), delay);
  };
}

function validateForm(form) {
  let isValid = true;
  const inputs = form.querySelectorAll('[required]');
  
  inputs.forEach(input => {
    if (!input.value.trim()) {
      isValid = false;
      input.classList.add('border-red-500');
      
      // Remove error class on input
      input.addEventListener('input', function() {
        this.classList.remove('border-red-500');
      });
    }
  });
  
  return isValid;
}

function initTooltips() {
  const tooltips = document.querySelectorAll('[data-tooltip]');
  tooltips.forEach(element => {
    element.addEventListener('mouseenter', function() {
      const tooltip = document.createElement('div');
      tooltip.className = 'absolute bg-gray-900 text-white px-3 py-2 rounded text-sm z-50';
      tooltip.textContent = this.getAttribute('data-tooltip');
      
      document.body.appendChild(tooltip);
      
      const rect = this.getBoundingClientRect();
      tooltip.style.left = (rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + 'px';
      tooltip.style.top = (rect.top - tooltip.offsetHeight - 10) + 'px';
    });
    
    element.addEventListener('mouseleave', function() {
      const tooltips = document.querySelectorAll('.absolute.bg-gray-900');
      tooltips.forEach(t => t.remove());
    });
  });
}

function initNotifications() {
  const notifications = document.querySelectorAll('[data-notification]');
  notifications.forEach(notification => {
    const type = notification.getAttribute('data-notification');
    const timeout = parseInt(notification.getAttribute('data-timeout')) || 5000;
    
    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transform = 'translateY(-20px)';
      notification.style.transition = 'all 0.3s ease';
      
      setTimeout(() => notification.remove(), 300);
    }, timeout);
  });
}

// Export functions for use in other scripts
window.dashboardUtils = {
  validateForm,
  debounce
};
