class LugarFavorito {
    constructor({
        idLugarFavorito,
        idCliente,
        nombreLugar,
        direccion,
        latitud,
        longitud,
        icono = 'place',
        createLugarFavorito,
        updateLugarFavorito
    }) {
        this.idLugarFavorito = idLugarFavorito;
        this.idCliente = idCliente;
        this.nombreLugar = nombreLugar;
        this.direccion = direccion;
        this.latitud = this.validarCoordenada(latitud, -90, 90);
        this.longitud = this.validarCoordenada(longitud, -180, 180);
        this.icono = icono || 'place';
        this.createLugarFavorito = createLugarFavorito;
        this.updateLugarFavorito = updateLugarFavorito;
    }

    validarCoordenada(valor, min, max) {
        const coord = parseFloat(valor);
        if (isNaN(coord)) return null;
        if (coord < min || coord > max) return null;
        return coord;
    }

    tieneCoordenadasValidas() {
        return this.latitud !== null && this.longitud !== null;
    }

    calcularDistanciaA(otraLatitud, otraLongitud) {
        if (!this.tieneCoordenadasValidas()) return null;

        const R = 6371; // Radio de la Tierra en km
        const dLat = this.degreesToRadians(otraLatitud - this.latitud);
        const dLon = this.degreesToRadians(otraLongitud - this.longitud);

        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                  Math.cos(this.degreesToRadians(this.latitud)) *
                  Math.cos(this.degreesToRadians(otraLatitud)) *
                  Math.sin(dLon/2) * Math.sin(dLon/2);

        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c; // Distancia en km
    }

    degreesToRadians(degrees) {
        return degrees * (Math.PI / 180);
    }

    actualizarUbicacion(latitud, longitud) {
        this.latitud = this.validarCoordenada(latitud, -90, 90);
        this.longitud = this.validarCoordenada(longitud, -180, 180);
        return this;
    }

    toJSON() {
        return {
            idLugarFavorito: this.idLugarFavorito,
            idCliente: this.idCliente,
            nombreLugar: this.nombreLugar,
            direccion: this.direccion,
            latitud: this.latitud,
            longitud: this.longitud,
            icono: this.icono,
            createLugarFavorito: this.createLugarFavorito,
            updateLugarFavorito: this.updateLugarFavorito
        };
    }
}

module.exports = LugarFavorito;
