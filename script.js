
document.getElementById('serviceForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    
    const serviceType = document.getElementById('serviceType').value;
    const userAgent = navigator.userAgent;
    const url = window.location.href;

    const queryString = `?name=${encodeURIComponent(name)}&phone=${encodeURIComponent(phone)}&email=${encodeURIComponent(email)}&serviceType=${encodeURIComponent(serviceType)}&userAgent=${encodeURIComponent(userAgent)}&url=${encodeURIComponent(url)}`;

    window.location.href = 'thank you.html' + queryString;
});
