// --------------------------
// DATOS DE 100 PRODUCTOS DEPORTIVOS
// --------------------------
const productos = [
    { codigo: "DEP-001", nombre: "Balón de Fútbol Profesional", categoria: "Fútbol", precio: 189000, stock: 45 },
    { codigo: "DEP-002", nombre: "Zapatillas de Running Hombre", categoria: "Running", precio: 320000, stock: 30 },
    { codigo: "DEP-003", nombre: "Raqueta de Tenis Aluminio", categoria: "Tenis", precio: 210000, stock: 22 },
    { codigo: "DEP-004", nombre: "Gafas de Natación Antivaho", categoria: "Natación", precio: 45000, stock: 80 },
    { codigo: "DEP-005", nombre: "Balón de Baloncesto Talla 7", categoria: "Baloncesto", precio: 165000, stock: 38 },
    { codigo: "DEP-006", nombre: "Guantes de Boxeo Cuero 12oz", categoria: "Boxeo", precio: 280000, stock: 15 },
    { codigo: "DEP-007", nombre: "Bicicleta de Montaña Rin 29", categoria: "Ciclismo", precio: 1850000, stock: 8 },
    { codigo: "DEP-008", nombre: "Yoga Mat Ecológico 6mm", categoria: "Yoga", precio: 89000, stock: 55 },
    { codigo: "DEP-009", nombre: "Mancuernas Ajustables 20kg", categoria: "Gimnasio", precio: 450000, stock: 18 },
    { codigo: "DEP-010", nombre: "Pelota de Voleibol Playa", categoria: "Voleibol", precio: 78000, stock: 40 },
    { codigo: "DEP-011", nombre: "Casco de Ciclismo Ventilado", categoria: "Ciclismo", precio: 195000, stock: 25 },
    { codigo: "DEP-012", nombre: "Traje de Baño Mujer Deportivo", categoria: "Natación", precio: 120000, stock: 35 },
    { codigo: "DEP-013", nombre: "Camiseta de Fútbol Selección", categoria: "Fútbol", precio: 230000, stock: 60 },
    { codigo: "DEP-014", nombre: "Cuerda para Saltar Profesional", categoria: "Gimnasio", precio: 32000, stock: 100 },
    { codigo: "DEP-015", nombre: "Zapatillas de Baloncesto", categoria: "Baloncesto", precio: 380000, stock: 20 },
    { codigo: "DEP-016", nombre: "Saco de Boxeo Relleno 50kg", categoria: "Boxeo", precio: 520000, stock: 10 },
    { codigo: "DEP-017", nombre: "Gorra de Running Transpirable", categoria: "Running", precio: 42000, stock: 70 },
    { codigo: "DEP-018", nombre: "Bloques de Yoga Espuma", categoria: "Yoga", precio: 38000, stock: 90 },
    { codigo: "DEP-019", nombre: "Red de Voleibol Reglamentaria", categoria: "Voleibol", precio: 145000, stock: 12 },
    { codigo: "DEP-020", nombre: "Tubos de Resistencia Set 5", categoria: "Gimnasio", precio: 98000, stock: 48 },
    { codigo: "DEP-021", nombre: "Balón de Fútbol Sala Talla 4", categoria: "Fútbol", precio: 110000, stock: 52 },
    { codigo: "DEP-022", nombre: "Lentes de Sol Ciclismo Polarizados", categoria: "Ciclismo", precio: 135000, stock: 33 },
    { codigo: "DEP-023", nombre: "Chaleco Flotador Natación Adulto", categoria: "Natación", precio: 75000, stock: 28 },
    { codigo: "DEP-024", nombre: "Muñequeras de Tenis Pack 2", categoria: "Tenis", precio: 28000, stock: 85 },
    { codigo: "DEP-025", nombre: "Banco de Pesas Ajustable", categoria: "Gimnasio", precio: 680000, stock: 7 },
    { codigo: "DEP-026", nombre: "Zapatillas de Running Mujer", categoria: "Running", precio: 299000, stock: 42 },
    { codigo: "DEP-027", nombre: "Peto de Fútbol Entrenamiento", categoria: "Fútbol", precio: 25000, stock: 120 },
    { codigo: "DEP-028", nombre: "Aro de Baloncesto Exterior", categoria: "Baloncesto", precio: 180000, stock: 14 },
    { codigo: "DEP-029", nombre: "Bolsa de Deporte Impermeable", categoria: "Accesorios", precio: 85000, stock: 65 },
    { codigo: "DEP-030", nombre: "Cinturón de Levantamiento Pesas", categoria: "Gimnasio", precio: 110000, stock: 30 },
    { codigo: "DEP-031", nombre: "Patines en Línea Ajustables", categoria: "Patinaje", precio: 340000, stock: 16 },
    { codigo: "DEP-032", nombre: "Pelota de Béisbol Cuero", categoria: "Béisbol", precio: 18000, stock: 150 },
    { codigo: "DEP-033", nombre: "Guantes de Béisbol Juvenil", categoria: "Béisbol", precio: 155000, stock: 22 },
    { codigo: "DEP-034", nombre: "Raqueta de Bádminton Set 2", categoria: "Bádminton", precio: 62000, stock: 58 },
    { codigo: "DEP-035", nombre: "Tabla de Surf Espuma 6ft", categoria: "Surf", precio: 380000, stock: 9 },
    { codigo: "DEP-036", nombre: "Leotardo de Gimnasia Artística", categoria: "Gimnasia", precio: 95000, stock: 44 },
    { codigo: "DEP-037", nombre: "Barra de Dominadas Puerta", categoria: "Gimnasio", precio: 125000, stock: 36 },
    { codigo: "DEP-038", nombre: "Calcetines Running Pack 5", categoria: "Running", precio: 48000, stock: 75 },
    { codigo: "DEP-039", nombre: "Espinilleras de Fútbol Profesional", categoria: "Fútbol", precio: 68000, stock: 50 },
    { codigo: "DEP-040", nombre: "Gorra de Ciclismo Ajustada", categoria: "Ciclismo", precio: 55000, stock: 40 },
    { codigo: "DEP-041", nombre: "Botella de Agua Deportiva 1L", categoria: "Accesorios", precio: 22000, stock: 200 },
    { codigo: "DEP-042", nombre: "Toalla de Microfibra Deportiva", categoria: "Accesorios", precio: 35000, stock: 110 },
    { codigo: "DEP-043", nombre: "Balón de Rugby Talla 5", categoria: "Rugby", precio: 140000, stock: 18 },
    { codigo: "DEP-044", nombre: "Guantes de Gimnasio Antideslizantes", categoria: "Gimnasio", precio: 42000, stock: 88 },
    { codigo: "DEP-045", nombre: "Sudadera con Capucha Deportiva", categoria: "Ropa", precio: 165000, stock: 55 },
    { codigo: "DEP-046", nombre: "Pantaloneta de Running Hombre", categoria: "Ropa", precio: 78000, stock: 70 },
    { codigo: "DEP-047", nombre: "Top Deportivo Mujer Soporte Alto", categoria: "Ropa", precio: 62000, stock: 60 },
    { codigo: "DEP-048", nombre: "Medias de Compresión Running", categoria: "Ropa", precio: 38000, stock: 95 },
    { codigo: "DEP-049", nombre: "Chaqueta Cortavientos Deportiva", categoria: "Ropa", precio: 198000, stock: 32 },
    { codigo: "DEP-050", nombre: "Short de Natación Hombre", categoria: "Natación", precio: 55000, stock: 68 },
    { codigo: "DEP-051", nombre: "Gorro de Natación Silicona", categoria: "Natación", precio: 18000, stock: 180 },
    { codigo: "DEP-052", nombre: "Palas de Natación Entrenamiento", categoria: "Natación", precio: 52000, stock: 45 },
    { codigo: "DEP-053", nombre: "Pull Buoy Flotador Natación", categoria: "Natación", precio: 32000, stock: 72 },
    { codigo: "DEP-054", nombre: "Zapatos de Ciclismo Carretera", categoria: "Ciclismo", precio: 420000, stock: 14 },
    { codigo: "DEP-055", nombre: "Pedales de Bicicleta Plataforma", categoria: "Ciclismo", precio: 85000, stock: 38 },
    { codigo: "DEP-056", nombre: "Luz Delantera Bicicleta LED", categoria: "Ciclismo", precio: 48000, stock: 80 },
    { codigo: "DEP-057", nombre: "Candado de Bicicleta Cadena", categoria: "Ciclismo", precio: 65000, stock: 55 },
    { codigo: "DEP-058", nombre: "Balón de Fútbol Niño Talla 3", categoria: "Fútbol", precio: 58000, stock: 90 },
    { codigo: "DEP-059", nombre: "Arco de Fútbol Plegable Infantil", categoria: "Fútbol", precio: 135000, stock: 20 },
    { codigo: "DEP-060", nombre: "Botines de Fútbol Pasto Natural", categoria: "Fútbol", precio: 285000, stock: 42 },
    { codigo: "DEP-061", nombre: "Botines de Fútbol Sintético", categoria: "Fútbol", precio: 245000, stock: 48 },
    { codigo: "DEP-062", nombre: "Medias de Fútbol Altas Pack 3", categoria: "Fútbol", precio: 36000, stock: 100 },
    { codigo: "DEP-063", nombre: "Guantes de Arquero Profesional", categoria: "Fútbol", precio: 180000, stock: 25 },
    { codigo: "DEP-064", nombre: "Silbato de Árbitro Metálico", categoria: "Accesorios", precio: 15000, stock: 250 },
    { codigo: "DEP-065", nombre: "Tarjetas de Árbitro Rojo/Amarillo", categoria: "Accesorios", precio: 12000, stock: 300 },
    { codigo: "DEP-066", nombre: "Cronómetro Deportivo Digital", categoria: "Accesorios", precio: 75000, stock: 40 },
    { codigo: "DEP-067", nombre: "Escuadro de Entrenamiento Fútbol", categoria: "Accesorios", precio: 28000, stock: 150 },
    { codigo: "DEP-068", nombre: "Conos de Entrenamiento Pack 10", categoria: "Accesorios", precio: 42000, stock: 120 },
    { codigo: "DEP-069", nombre: "Vallas de Entrenamiento Ajustables", categoria: "Accesorios", precio: 98000, stock: 28 },
    { codigo: "DEP-070", nombre: "Escalera de Coordinación 8m", categoria: "Accesorios", precio: 55000, stock: 60 },
    { codigo: "DEP-071", nombre: "Disco de Pesas 5kg Fundición", categoria: "Gimnasio", precio: 45000, stock: 80 },
    { codigo: "DEP-072", nombre: "Disco de Pesas 10kg Fundición", categoria: "Gimnasio", precio: 85000, stock: 60 },
    { codigo: "DEP-073", nombre: "Disco de Pesas 20kg Fundición", categoria: "Gimnasio", precio: 160000, stock: 40 },
    { codigo: "DEP-074", nombre: "Barra Olímpica 20kg 2.2m", categoria: "Gimnasio", precio: 580000, stock: 10 },
    { codigo: "DEP-075", nombre: "Kettlebell 16kg Hierro Fundido", categoria: "Gimnasio", precio: 135000, stock: 35 },
    { codigo: "DEP-076", nombre: "Kettlebell 24kg Hierro Fundido", categoria: "Gimnasio", precio: 195000, stock: 22 },
    { codigo: "DEP-077", nombre: "Bola Medicinal 8kg", categoria: "Gimnasio", precio: 98000, stock: 30 },
    { codigo: "DEP-078", nombre: "Rueda Abdominal Profesional", categoria: "Gimnasio", precio: 42000, stock: 75 },
    { codigo: "DEP-079", nombre: "Soporte para Barra de Dominadas", categoria: "Gimnasio", precio: 220000, stock: 12 },
    { codigo: "DEP-080", nombre: "Máquina de Remo Plegable", categoria: "Gimnasio", precio: 1250000, stock: 5 },
    { codigo: "DEP-081", nombre: "Cinta de Correr Eléctrica", categoria: "Gimnasio", precio: 2100000, stock: 4 },
    { codigo: "DEP-082", nombre: "Bicicleta Estática Magnética", categoria: "Gimnasio", precio: 980000, stock: 6 },
    { codigo: "DEP-083", nombre: "Elástico de Cadera Resistencia Fuerte", categoria: "Gimnasio", precio: 28000, stock: 130 },
    { codigo: "DEP-084", nombre: "Foam Roller Masaje Muscular", categoria: "Gimnasio", precio: 52000, stock: 85 },
    { codigo: "DEP-085", nombre: "Bola de Masaje Lacrosse", categoria: "Gimnasio", precio: 18000, stock: 200 },
    { codigo: "DEP-086", nombre: "Vendas de Boxeo 4.5m Pack 2", categoria: "Boxeo", precio: 32000, stock: 90 },
    { codigo: "DEP-087", nombre: "Protector Bucal Boxeo/MMA", categoria: "Boxeo", precio: 25000, stock: 110 },
    { codigo: "DEP-088", nombre: "Casco de Boxeo Acolchado", categoria: "Boxeo", precio: 210000, stock: 15 },
    { codigo: "DEP-089", nombre: "Guantes de MMA Sparring", categoria: "Boxeo", precio: 165000, stock: 28 },
    { codigo: "DEP-090", nombre: "Pads de Boxeo Curvos Pack 2", categoria: "Boxeo", precio: 185000, stock: 20 },
    { codigo: "DEP-091", nombre: "Zapatillas de Boxeo Profesionales", categoria: "Boxeo", precio: 260000, stock: 18 },
    { codigo: "DEP-092", nombre: "Soga de Boxeo Revestida", categoria: "Boxeo", precio: 45000, stock: 70 },
    { codigo: "DEP-093", nombre: "Bolsa de Velocidad Boxeo", categoria: "Boxeo", precio: 145000, stock: 22 },
    { codigo: "DEP-094", nombre: "Plataforma de Salto 30cm", categoria: "Gimnasio", precio: 120000, stock: 32 },
    { codigo: "DEP-095", nombre: "Plataforma de Salto 45cm", categoria: "Gimnasio", precio: 155000, stock: 25 },
    { codigo: "DEP-096", nombre: "Plataforma de Salto 60cm", categoria: "Gimnasio", precio: 190000, stock: 18 },
    { codigo: "DEP-097", nombre: "Set de Pesas Rusas 4-24kg", categoria: "Gimnasio", precio: 890000, stock: 3 },
    { codigo: "DEP-098", nombre: "Mochila de Hidratación 2L Running", categoria: "Running", precio: 110000, stock: 40 },
    { codigo: "DEP-099", nombre: "Reloj Deportivo GPS Multideporte", categoria: "Tecnología", precio: 750000, stock: 12 },
    { codigo: "DEP-100", nombre: "Audífonos Bluetooth Deportivos", categoria: "Tecnología", precio: 180000, stock: 50 }
];

// --------------------------
// FUNCIONES PRINCIPALES
// --------------------------
const cuerpoTabla = document.getElementById('cuerpoTabla');
const buscador = document.getElementById('buscador');
const sinResultados = document.getElementById('sinResultados');

// Función para renderizar productos en la tabla
function renderizarProductos(listaProductos) {
    // Limpiar tabla
    cuerpoTabla.innerHTML = '';

    // Mostrar/ocultar mensaje sin resultados
    if (listaProductos.length === 0) {
        sinResultados.classList.remove('oculto');
        return;
    }
    sinResultados.classList.add('oculto');

    // Insertar cada producto como fila
    listaProductos.forEach(producto => {
        const fila = document.createElement('tr');
        fila.innerHTML = `
            <td><strong>${producto.codigo}</strong></td>
            <td>${producto.nombre}</td>
            <td>${producto.categoria}</td>
            <td>$${producto.precio.toLocaleString('es-CO')}</td>
            <td>${producto.stock} unid.</td>
        `;
        cuerpoTabla.appendChild(fila);
    });
}

// Función para filtrar productos según búsqueda
function filtrarProductos(textoBusqueda) {
    const texto = textoBusqueda.toLowerCase().trim();
    
    const productosFiltrados = productos.filter(producto => {
        return (
            producto.codigo.toLowerCase().includes(texto) ||
            producto.nombre.toLowerCase().includes(texto) ||
            producto.categoria.toLowerCase().includes(texto) ||
            producto.precio.toString().includes(texto) ||
            producto.stock.toString().includes(texto)
        );
    });

    renderizarProductos(productosFiltrados);
}

// --------------------------
// INICIALIZACIÓN Y EVENTOS
// --------------------------
// Cargar todos los productos al abrir la página
document.addEventListener('DOMContentLoaded', () => {
    renderizarProductos(productos);
});

// Ejecutar búsqueda cada vez que el usuario escribe
buscador.addEventListener('input', (e) => {
    filtrarProductos(e.target.value);
});