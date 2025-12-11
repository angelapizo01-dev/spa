function includeHTML() {
    const includes = document.querySelectorAll('[data-include]');

    includes.forEach(el => {
        const file = el.getAttribute('data-include');

        fetch(file)
            .then(response => {
                if (!response.ok) return Promise.reject("Archivo no encontrado");
                return response.text();
            })
            .then(data => (el.innerHTML = data))
            .catch(error => console.error('Error cargando archivo:', file, error));
    });
}

document.addEventListener("DOMContentLoaded", includeHTML);
