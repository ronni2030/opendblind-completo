class TicketSoporte {
    constructor({
        id,
        asunto,
        descripcion = '',
        usuario,
        estado = 'pendiente',
        prioridad = 'media',
        fecha = new Date(),
        activo = true,
        createdAt,
        updatedAt
    }) {
        this.id = id;
        this.asunto = asunto;
        this.descripcion = descripcion;
        this.usuario = usuario;
        this.estado = this.validarEstado(estado);
        this.prioridad = this.validarPrioridad(prioridad);
        this.fecha = fecha instanceof Date ? fecha : new Date(fecha);
        this.activo = activo !== false;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    validarEstado(estado) {
        const estadosPermitidos = ['pendiente', 'en_proceso', 'resuelto', 'cerrado'];
        return estadosPermitidos.includes(estado) ? estado : 'pendiente';
    }

    validarPrioridad(prioridad) {
        const prioridadesPermitidas = ['baja', 'media', 'alta'];
        return prioridadesPermitidas.includes(prioridad) ? prioridad : 'media';
    }

    tomarTicket() {
        this.estado = 'en_proceso';
        return this;
    }

    marcarComoResuelto() {
        this.estado = 'resuelto';
        return this;
    }

    cerrarTicket() {
        this.estado = 'cerrado';
        return this;
    }

    aumentarPrioridad() {
        if (this.prioridad === 'baja') this.prioridad = 'media';
        else if (this.prioridad === 'media') this.prioridad = 'alta';
        return this;
    }

    disminuirPrioridad() {
        if (this.prioridad === 'alta') this.prioridad = 'media';
        else if (this.prioridad === 'media') this.prioridad = 'baja';
        return this;
    }

    esUrgente() {
        return this.prioridad === 'alta';
    }

    puedeSerEditado() {
        return this.estado === 'pendiente' || this.estado === 'en_proceso';
    }

    estaCerrado() {
        return this.estado === 'cerrado' || this.estado === 'resuelto';
    }

    toJSON() {
        return {
            id: this.id,
            asunto: this.asunto,
            descripcion: this.descripcion,
            usuario: this.usuario,
            estado: this.estado,
            prioridad: this.prioridad,
            fecha: this.fecha,
            activo: this.activo,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt
        };
    }
}

module.exports = TicketSoporte;
