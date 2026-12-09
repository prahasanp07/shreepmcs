// Form Submission Handler - Sends data to Google Apps Script
// Replace YOUR_DEPLOYMENT_URL_HERE with your actual Google Apps Script deployment URL

const GOOGLE_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzfr1oZfQKBkXFhBHyTuBB_ZpjC5VxD9OMqQPoTZRBSQKvtHfCKvnfbL9jTiKe4F_dg/exec";

// Enable smooth scrolling for anchor links
document.documentElement.style.scrollBehavior = 'smooth';

document.addEventListener('DOMContentLoaded', function() {
  // Find the form in the quote/contact section - try multiple selectors for different pages
  const form = document.querySelector('.bg-orange form:not([data-launch-form])') || document.querySelector('form:not([data-launch-form])');
  const submitButton = form ? form.querySelector('.btn-dark') : null;
  
  if (form && submitButton) {
    form.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      // Get form field elements
      const nameInput = form.querySelector('input[aria-label="Your Name"]');
      const organizationInput = form.querySelector('input[aria-label="Your Organization"]');
      const programSelect = form.querySelector('select[aria-label="Select A Service"]') || form.querySelector('select[aria-label="Select A Program"]');
      const emailInput = form.querySelector('input[aria-label="Your Email ID"]');
      const phoneInput = form.querySelector('input[aria-label="Your Phone Number"]');
      
      // Validate that all fields exist
      if (!nameInput || !emailInput) {
        console.error('Required form fields missing');
        alert('Form structure error. Please refresh the page.');
        return;
      }
      
      // Validate required fields
      if (!nameInput.value.trim()) {
        alert('Please enter your name.');
        nameInput.focus();
        return;
      }
      
      if (!emailInput.value.trim()) {
        alert('Please enter your email address.');
        emailInput.focus();
        return;
      }
      
      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        alert('Please enter a valid email address.');
        emailInput.focus();
        return;
      }
      
      // Prepare form data
      const formData = {
        name: nameInput.value.trim(),
        organization: organizationInput ? organizationInput.value.trim() : '',
        program: programSelect && programSelect.selectedIndex > 0 ? programSelect.options[programSelect.selectedIndex].text.replace(/\s+/g, ' ').trim() : '',
        email: emailInput.value.trim(),
        phone: phoneInput ? phoneInput.value.trim() : ''
      };
      
      // Disable submit button and show loading state
      const originalButtonText = submitButton.textContent;
      submitButton.disabled = true;
      submitButton.textContent = 'Submitting...';
      
      try {
        
        const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData)
        });
        
        console.log('Request sent. Showing success (no-cors mode cannot read response)');
        
        submitButton.textContent = '✓ Submitted Successfully!';
        submitButton.classList.add('btn-success');
        submitButton.classList.remove('btn-dark');
        
        // Reset form fields
        form.reset();
        
        // Show success message
        alert('Thank you for your inquiry!\n\nWe have received your details and will contact you shortly.');
        
        // Restore button after 3 seconds
        setTimeout(function() {
          submitButton.textContent = originalButtonText;
          submitButton.classList.remove('btn-success');
          submitButton.classList.add('btn-dark');
          submitButton.disabled = false;
        }, 3000);
      } catch (error) {
        // Network or fetch error
        console.error('Form submission error:', error);
        submitButton.textContent = originalButtonText;
        submitButton.disabled = false;
        alert('Error submitting form. Please try again.\n\nError: ' + error.message + '\n\nCheck browser console for details.');
      }
    });
  } else if (!document.querySelector('[data-launch-form]')) {
    console.warn('Form elements not found. Please check the form structure.');
  }
});
