

const registros = [];


const dialogo = document.querySelector('#confirmacion');
const formulario = document.querySelector('#producto');
const estado = document.querySelector('#estado');


document.querySelector('#limpiar').onclick = () => {

    dialogo.returnValue = 'cancelar';

    dialogo.showModal();

};


dialogo.addEventListener('close', () => {

    if (dialogo.returnValue === 'confirmar') {

        formulario.reset();

        estado.textContent = 'Formulario limpiado correctamente.';

    } else {

        estado.textContent = 'Operación cancelada.';

    }

});

formulario.addEventListener('submit', (evento) => {

    evento.preventDefault();

    // Obtener datos del formulario
    const datos = Object.fromEntries(
        new FormData(formulario)
    );

    
    if (!datos.nombre.trim()) {

        estado.textContent = 'Escriba un nombre válido.';

        return;

    }

    
    registros.push(datos);

    estado.textContent =
        `Registro guardado: ${datos.nombre}`;

    console.log('Registros:', registros);

});


document.querySelectorAll('[data-accion]').forEach(boton => {

    boton.addEventListener('click', () => {

        switch (boton.dataset.accion) {

            case 'nuevo':

                document.querySelector('#limpiar').click();

                break;

            case 'guardar':

                formulario.requestSubmit();

                break;

            case 'ayuda':

                estado.textContent =
                    'Complete los campos y pulse Guardar.';

                alert('Complete los campos y pulse Guardar.');

                break;

        }

    });

});
