/**
 * Epic Tech AI Platform Landing Page JavaScript
 * Author: Mahcine
 * Version: 1.0
 */

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
            
            // Toggle icon between bars and X
            const icon = mobileMenuBtn.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // Sticky header
    const header = document.querySelector('header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.classList.add('sticky');
            } else {
                header.classList.remove('sticky');
            }
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Close mobile menu if open
                if (nav && nav.classList.contains('active')) {
                    nav.classList.remove('active');
                    const icon = mobileMenuBtn.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
                
                // Scroll to target
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Waitlist form submission
    const waitlistForm = document.getElementById('waitlistForm');
    const formSuccess = document.getElementById('formSuccess');
    
    if (waitlistForm && formSuccess) {
        waitlistForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(waitlistForm);
            const formDataObj = {};
            
            formData.forEach((value, key) => {
                formDataObj[key] = value;
            });
            
            // In a real implementation, you would send this data to your server
            // For this demo, we'll just simulate a successful submission
            
            // Simulate API call with timeout
            setTimeout(() => {
                // Hide form and show success message
                waitlistForm.style.display = 'none';
                formSuccess.style.display = 'block';
                
                // Log form data to console (for demo purposes)
                console.log('Form submitted with data:', formDataObj);
                
                // In a real implementation, you would handle the API response here
            }, 1000);
        });
    }
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (email) {
                // In a real implementation, you would send this data to your server
                // For this demo, we'll just simulate a successful submission
                
                // Clear input
                emailInput.value = '';
                
                // Show success message
                alert('Thank you for subscribing to our newsletter!');
                
                // Log email to console (for demo purposes)
                console.log('Newsletter subscription:', email);
            }
        });
    }
    
    // Animation on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.feature-card, .step, .about-content, .about-image');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.classList.add('animate');
            }
        });
    };
    
    // Initial check for elements in view
    animateOnScroll();
    
    // Check on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .feature-card, .step, .about-content, .about-image {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .feature-card.animate, .step.animate, .about-content.animate, .about-image.animate {
            opacity: 1;
            transform: translateY(0);
        }
        
        .feature-card:nth-child(2) {
            transition-delay: 0.1s;
        }
        
        .feature-card:nth-child(3) {
            transition-delay: 0.2s;
        }
        
        .feature-card:nth-child(4) {
            transition-delay: 0.3s;
        }
        
        .feature-card:nth-child(5) {
            transition-delay: 0.4s;
        }
        
        .feature-card:nth-child(6) {
            transition-delay: 0.5s;
        }
        
        .step:nth-child(3) {
            transition-delay: 0.1s;
        }
        
        .step:nth-child(5) {
            transition-delay: 0.2s;
        }
        
        .step:nth-child(7) {
            transition-delay: 0.3s;
        }
        
        nav.active {
            display: block;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: rgba(15, 15, 26, 0.95);
            padding: 1rem 0;
            backdrop-filter: blur(10px);
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        nav.active ul {
            flex-direction: column;
            align-items: center;
            gap: 1rem;
        }
        
        header.sticky {
            background: rgba(15, 15, 26, 0.95);
            padding: 1rem 0;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }
    `;
    
    document.head.appendChild(style);
});

// Handle form data submission to server
// This is a placeholder function that would be implemented in a real application
function submitFormToServer(formData) {
    // In a real implementation, this would be an API call to your server
    // For example:
    /*
    return fetch('https://api.epictech.ai/waitlist', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        return data;
    })
    .catch(error => {
        console.error('Error submitting form:', error);
        throw error;
    });
    */
    
    // For this demo, we'll just return a promise that resolves after a delay
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                success: true,
                message: 'Thank you for joining our waitlist!'
            });
        }, 1000);
    });
}