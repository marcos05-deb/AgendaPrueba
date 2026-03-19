const eventos = [];
const eventosElement = document.getElementById('eventos');
const formulario = document.getElementById('formulario');

formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    const titulo = document.getElementById('titulo').value;
    const fecha = document.getElementById('fecha').value;
    const hora = document.getElementById('hora').value;
    const descripcion = document.getElementById('descripcion').value;

    const evento = {
        titulo,
        fecha,
        hora,
        descripcion
    };

    eventos.push(evento);
    agregarEvento(evento);
    formulario.reset();
});

function agregarEvento(evento) {
    const li = document.createElement('li');
    li.textContent = `${evento.titulo} - ${evento.fecha} ${evento.hora}`;
    li.addEventListener('click', () => {
        alert(evento.descripcion);
    });
    eventosElement.appendChild(li);
}
