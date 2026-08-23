function showSuccess(title, message, timer = 5000) {
    if (typeof Swal !== 'undefined') {
        Swal.fire({
            icon: 'success',
            title: title || 'Success!',
            html: message, 
            timer: timer,
            showConfirmButton: false
        });
    } else {
        alert(message || 'Success!');
    }
}

function showError(message, timer = 5000) {
    if (typeof Swal !== 'undefined') {
        Swal.fire({
            icon: 'error',
            title: 'Error!',
            text: message,
            timer: timer,
            showConfirmButton: false
        });
    } else {
        alert('Error: ' + message);
    }
}

function showInfo(title, message) {
    if (typeof Swal !== 'undefined') {
        Swal.fire({
            icon: 'info',
            title: title,
            text: message,
            confirmButtonText: 'OK'
        });
    } else {
        alert(message);
    }
}

function clearForm() {
    const titleInput = document.querySelector('input[name="title"]');
    const descTextarea = document.querySelector('textarea[name="description"]');
    if (titleInput) titleInput.value = '';
    if (descTextarea) descTextarea.value = '';
}
