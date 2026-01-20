class PuntoCritico {
    constructor({
        idPuntoCritico,
        nombrePunto,
        descripcion,
        tipo = 'obstaculo',
        severidad = 'media',
        latitud,
        longitud,
        radio = 20,
        esTemporal = true,
        fechaInicio,
        fechaEstimadaFin,
        reportadoPor,
        verificado = false,
        numeroReportes = 1,
        rutaAlternativa,
        estado = 'activo',
        activo = true,
        createPuntoCritico,
        updatePuntoCritico
    }) {
        this.idPuntoCritico = idPuntoCritico;
        this.nombrePunto = nombrePunto;
        this.descripcion = descripcion;
        this.tipo = this.validarTipo(tipo);
        this.severidad = this.validarSeveridad(severidad);
        this.latitud = this.validarCoordenada(latitud, -90, 90);
        this.longitud = this.validarCoordenada(longitud, -180, 180);
        this.radio = this.validarRadio(radio);
        this.esTemporal = esTemporal !== false;
        this.fechaInicio = fechaInicio instanceof Date ? fechaInicio : new Date(fechaInicio || Date.now());
        this.fechaEstimadaFin = fechaEstimadaFin instanceof Date ? fechaEstimadaFin : (fechaEstimadaFin ? new Date(fechaEstimadaFin) : null);
        this.reportadoPor = reportadoPor;
        this.verificado = verificado === true;
        this.numeroReportes = numeroReportes || 1;
        this.rutaAlternativa = rutaAlternativa;
        this.estado = this.validarEstado(estado);
        this.activo = activo !== false;
        this.createPuntoCritico = createPuntoCritico;
        this.updatePuntoCritico = updatePuntoCritico;
    }

    validarTipo(tipo) {
        const tiposPermitidos = ['obra', 'obstaculo', 'peligro', 'zona_inaccesible', 'otro'];
        return tiposPermitidos.includes(tipo) ? tipo : 'obstaculo';
    }

    validarSeveridad(severidad) {
        const severidadesPermitidas = ['baja', 'media', 'alta', 'critica'];
        return severidadesPermitidas.includes(severidad) ? severidad : 'media';
    }

    validarEstado(estado) {
        const estadosPermitidos = ['activo', 'en_revision', 'resuelto', 'descartado'];
        return estadosPermitidos.includes(estado) ? estado : 'activo';
    }

    validarCoordenada(valor, min, max) {
        const coord = parseFloat(valor);
        if (isNaN(coord)) return null;
        if (coord < min || coord > max) return null;
        return coord;
    }

    validarRadio(radio) {
        const r = parseFloat(radio);
        if (isNaN(r) || r < 5) return 20;
        if (r > 200) return 200;
        return r;
    }

    tieneCoordenadasValidas() {
        return this.latitud !== null && this.longitud !== null;
    }

    esCritico() {
        return this.severidad === 'critica' || this.severidad === 'alta';
    }

    estaActivo() {
        return this.estado === 'activo' && this.activo === true;
    }

    haVencido() {
        if (!this.esTemporal || !this.fechaEstimadaFin) return false;
        return new Date() > this.fechaEstimadaFin;
    }

    incrementarReportes() {
        this.numeroReportes++;
        return this;
    }

    marcarComoVerificado() {
        this.verificado = true;
        return this;
    }

    marcarComoResuelto() {
        this.estado = 'resuelto';
        return this;
    }

    dentroDeLaZona(latitud, longitud) {
        if (!this.tieneCoordenadasValidas()) return false;

        const distancia = this.calcularDistanciaA(latitud, longitud);
        return distancia <= this.radio;
    }

    calcularDistanciaA(otraLatitud, otraLongitud) {
        if (!this.tieneCoordenadasValidas()) return null;

        const R = 6371000; // Radio de la Tierra en metros
        const dLat = this.degreesToRadians(otraLatitud - this.latitud);
        const dLon = this.degreesToRadians(otraLongitud - this.longitud);

        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                  Math.cos(this.degreesToRadians(this.latitud)) *
                  Math.cos(this.degreesToRadians(otraLatitud)) *
                  Math.sin(dLon/2) * Math.sin(dLon/2);

        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c; // Distancia en metros
    }

    degreesToRadians(degrees) {
        return degrees * (Math.PI / 180);
    }

    diasRestantes() {
        if (!this.fechaEstimadaFin) return null;
        const ahora = new Date();
        const diferencia = this.fechaEstimadaFin - ahora;
        return Math.ceil(diferencia / (1000 * 60 * 60 * 24));
    }

    toJSON() {
        return {
            idPuntoCritico: this.idPuntoCritico,
            nombrePunto: this.nombrePunto,
            descripcion: this.descripcion,
            tipo: this.tipo,
            severidad: this.severidad,
            latitud: this.latitud,
            longitud: this.longitud,
            radio: this.radio,
            esTemporal: this.esTemporal,
            fechaInicio: this.fechaInicio,
            fechaEstimadaFin: this.fechaEstimadaFin,
            reportadoPor: this.reportadoPor,
            verificado: this.verificado,
            numeroReportes: this.numeroReportes,
            rutaAlternativa: this.rutaAlternativa,
            estado: this.estado,
            activo: this.activo,
            esCritico: this.esCritico(),
            haVencido: this.haVencido(),
            diasRestantes: this.diasRestantes(),
            createPuntoCritico: this.createPuntoCritico,
            updatePuntoCritico: this.updatePuntoCritico
        };
    }
}

module.exports = PuntoCritico;
