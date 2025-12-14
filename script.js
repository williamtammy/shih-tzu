(function(){
    emailjs.init("6qwP9hBmEOZXS_pjf"); // Your Public Key
})();

document.getElementById('puppyForm').addEventListener('submit', function(event) {
    event.preventDefault();

    emailjs.sendForm('service_xsb4o2f', 'template_ahbhvp6', this)
        .then(function() {
            alert('Message sent successfully!');
            document.getElementById('puppyForm').reset();
        }, function(error) {
            alert('Failed to send message. Error: ' + JSON.stringify(error));
        });
});