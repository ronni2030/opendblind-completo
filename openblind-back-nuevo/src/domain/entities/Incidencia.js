class Incidencia {
    constructor({ 
        id, 
        titulo, 
        descripcion = '', 
        zona, 
        tipo = 'otro', 
        estado = 'pendiente', 
        fecha = new Date(), 
        activo = true,
        createdAt,
        updatedAt
    }) {
        this.id = id;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.zona = zona;
        this.tipo = this.validarTipo(tipo);
        this.estado = this.validarEstado(estado);
        this.fecha = fecha instanceof Date ? fecha : new Date(fecha);
        this.activo = activo !== false;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    validarTipo(tipo) {
        const tiposPermitidos = ['accesibilidad', 'señalización', 'infraestructura', 'otro'];
        return tiposPermitidos.includes(tipo) ? tipo : 'otro';
    }

    validarEstado(estado) {
        const estadosPermitidos = ['pendiente', 'en_revision', 'resuelta', 'descartada'];
        return estadosPermitidos.includes(estado) ? estado : 'pendiente';
    }

    marcarComoResuelta() {
        this.estado = 'resuelta';
        return this;
    }

    puedeSerEditada() {
        return this.estado === 'pendiente' || this.estado === 'en_revision';
    }

    esActiva() {
        return this.activo === true;
    }

    toJSON() {
        return {
            id: this.id,
            titulo: this.titulo,
            descripcion: this.descripcion,
            zona: this.zona,
            tipo: this.tipo,
            estado: this.estado,
            fecha: this.fecha,
            activo: this.activo,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt
        };
    }
}

module.exports = Incidencia;