class TrackingUbicacion {
    constructor({
        idTracking,
        idUser,
        latitud,
        longitud,
        precision,
        velocidad,
        direccion,
        altitud,
        tipoEvento = 'navegacion_activa',
        idRuta,
        activo = true,
        fechaRegistro
    }) {
        this.idTracking = idTracking;
        this.idUser = idUser;
        this.latitud = this.validarCoordenada(latitud, -90, 90);
        this.longitud = this.validarCoordenada(longitud, -180, 180);
        this.precision = precision ? parseFloat(precision) : null;
        this.velocidad = velocidad ? parseFloat(velocidad) : null;
        this.direccion = direccion ? parseFloat(direccion) : null;
        this.altitud = altitud ? parseFloat(altitud) : null;
        this.tipoEvento = this.validarTipoEvento(tipoEvento);
        this.idRuta = idRuta;
        this.activo = activo !== false;
        this.fechaRegistro = fechaRegistro instanceof Date ? fechaRegistro : new Date(fechaRegistro || Date.now());
    }

    validarCoordenada(valor, min, max) {
        const coord = parseFloat(valor);
        if (isNaN(coord)) return null;
        if (coord < min || coord > max) return null;
        return coord;
    }

    validarTipoEvento(tipo) {
        const tiposPermitidos = ['navegacion_activa', 'seguimiento', 'emergencia', 'manual'];
        return tiposPermitidos.includes(tipo) ? tipo : 'navegacion_activa';
    }

    tieneCoordenadasValidas() {
        return this.latitud !== null && this.longitud !== null;
    }

    esEmergencia() {
        return this.tipoEvento === 'emergencia';
    }

    obtenerVelocidadKmH() {
        if (!this.velocidad) return 0;
        return this.velocidad * 3.6; // Convertir m/s a km/h
    }

    esPrecisionAlta() {
        if (!this.precision) return false;
        return this.precision <= 10; // Menos de 10 metros es alta precisión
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

    marcarComoEmergencia() {
        this.tipoEvento = 'emergencia';
        return this;
    }

    toJSON() {
        return {
            idTracking: this.idTracking,
            idUser: this.idUser,
            latitud: this.latitud,
            longitud: this.longitud,
            precision: this.precision,
            velocidad: this.velocidad,
            velocidadKmH: this.obtenerVelocidadKmH(),
            direccion: this.direccion,
            altitud: this.altitud,
            tipoEvento: this.tipoEvento,
            idRuta: this.idRuta,
            activo: this.activo,
            fechaRegistro: this.fechaRegistro,
            esPrecisionAlta: this.esPrecisionAlta()
        };
    }
}

module.exports = TrackingUbicacion;
