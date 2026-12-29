
```javascript
document.addEventListener('DOMContentLoaded', () => {
    const buscadorIP = document.getElementById('buscadorIP');
    const botonesFiltro = document.querySelectorAll('.btn-filtro');
    const filasTabla = document.querySelectorAll('#tablaIP tbody tr');
    let filtroActual = 'todos';

    function filtrarTabla() {
        const textoBusqueda = buscadorIP.value.toLowerCase().trim();
        filasTabla.forEach(fila => {
            const tipo = fila.getAttribute('data-tipo');
            const contenidoFila = fila.textContent.toLowerCase();
            const coincideFiltro = (filtroActual === 'todos') || (tipo === filtroActual);
            const coincideTexto = contenidoFila.includes(textoBusqueda);
            fila.style.display = (coincideFiltro && coincideTexto) ? '' : 'none';
        });
    }

    if (buscadorIP) {
        buscadorIP.addEventListener('input', filtrarTabla);
    }

    botonesFiltro.forEach(boton => {
        boton.addEventListener('click', () => {
            botonesFiltro.forEach(b => b.classList.remove('activo'));
            boton.classList.add('activo');
            filtroActual = boton.getAttribute('data-filtro');
            filtrarTabla();
        });
    });

    const acordeonHeaders = document.querySelectorAll('.acordeon-header');
    acordeonHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const body = header.nextElementSibling;
            const icono = header.querySelector('.icono');
            const estaAbierto = body.style.maxHeight && body.style.maxHeight !== '0px';
            document.querySelectorAll('.acordeon-body').forEach(b => b.style.maxHeight = null);
            document.querySelectorAll('.acordeon-header .icono').forEach(i => i.textContent = '+');
            if (!estaAbierto) {
                body.style.maxHeight = body.scrollHeight + 'px';
                icono.textContent = '−';
            }
        });
    });

    const modal = document.getElementById('visorModal');
    const imgAmpliada = document.getElementById('imgAmpliada');
    const captionModal = document.getElementById('captionModal');
    const cerrarModal = document.querySelector('.cerrar-modal');
    const imagenesZoom = document.querySelectorAll('.zoomable');

    imagenesZoom.forEach(img => {
        img.addEventListener('click', () => {
            modal.style.display = 'block';
            imgAmpliada.src = img.src;
            captionModal.textContent = img.alt;
        });
    });

    if (cerrarModal) {
        cerrarModal.addEventListener('click', () => { modal.style.display = 'none'; });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) { modal.style.display = 'none'; }
    });
});

function copiarIP(ip, boton) {
    navigator.clipboard.writeText(ip).then(() => {
        const original = boton.textContent;
        boton.textContent = '✅';
        setTimeout(() => { boton.textContent = original; }, 1200);
    });
}

function simularPing(destino) {
    const consola = document.getElementById('consolaCMD');
    if (destino === 'impresora') {
        consola.textContent = "C:\\Users\\Laptop_Piso2> ping 192.168.1.11\n\nHaciendo ping a 192.168.1.11 con 32 bytes de datos:\nRespuesta desde 192.168.1.11: bytes=32 tiempo=2ms TTL=64\nRespuesta desde 192.168.1.11: bytes=32 tiempo=1ms TTL=64\n\nEstadísticas: Enviados = 2, Recibidos = 2, Perdidos = 0 -> ¡Impresora accesible sin Doble NAT!";
    } else if (destino === 'gateway') {
        consola.textContent = "C:\\Users\\Laptop_Piso2> ping 192.168.1.1\n\nHaciendo ping a 192.168.1.1 con 32 bytes de datos:\nRespuesta desde 192.168.1.1: bytes=32 tiempo=1ms TTL=64\nRespuesta desde 192.168.1.1: bytes=32 tiempo=1ms TTL=64\n\nEstadísticas: Enlace troncal Cat 6 estable (<2ms de latencia).";
    } else if (destino === 'internet') {
        consola.textContent = "C:\\Users\\Laptop_Piso2> ping 8.8.8.8\n\nHaciendo ping a 8.8.8.8 con 32 bytes de datos:\nRespuesta desde 8.8.8.8: bytes=32 tiempo=14ms TTL=117\nRespuesta desde 8.8.8.8: bytes=32 tiempo=15ms TTL=117\n\nEstadísticas: Salida a Internet operativa desde el Nodo Mesh del Piso 2.";
    }
}