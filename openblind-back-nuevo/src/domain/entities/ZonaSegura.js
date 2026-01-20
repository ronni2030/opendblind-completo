class ZonaSegura {
    constructor({
        idZonaSegura,
        nombreZona,
        descripcion,
        tipo = 'parada_segura',
        latitud,
        longitud,
        radio = 50,
        tieneRampa = false,
        tieneSenalAuditiva = false,
        tieneSenalTactil = false,
        iluminacion = 'regular',
        horarioDisponible,
        contactoEmergencia,
        verificado = false,
        creadoPor = 'admin',
        activo = true,
        createZonaSegura,
        updateZonaSegura
    }) {
        this.idZonaSegura = idZonaSegura;
        this.nombreZona = nombreZona;
        this.descripcion = descripcion;
        this.tipo = this.validarTipo(tipo);
        this.latitud = this.validarCoordenada(latitud, -90, 90);
        this.longitud = this.validarCoordenada(longitud, -180, 180);
        this.radio = this.validarRadio(radio);
        this.tieneRampa = tieneRampa === true;
        this.tieneSenalAuditiva = tieneSenalAuditiva === true;
        this.tieneSenalTactil = tieneSenalTactil === true;
        this.iluminacion = this.validarIluminacion(iluminacion);
        this.horarioDisponible = horarioDisponible;
        this.contactoEmergencia = contactoEmergencia;
        this.verificado = verificado === true;
        this.creadoPor = this.validarCreadoPor(creadoPor);
        this.activo = activo !== false;
        this.createZonaSegura = createZonaSegura;
        this.updateZonaSegura = updateZonaSegura;
    }

    validarTipo(tipo) {
        const tiposPermitidos = ['parada_segura', 'cruce_accesible', 'zona_protegida', 'punto_encuentro'];
        return tiposPermitidos.includes(tipo) ? tipo : 'parada_segura';
    }

    validarCoordenada(valor, min, max) {
        const coord = parseFloat(valor);
        if (isNaN(coord)) return null;
        if (coord < min || coord > max) return null;
        return coord;
    }

    validarRadio(radio) {
        const r = parseFloat(radio);
        if (isNaN(r) || r < 10) return 50;
        if (r > 500) return 500;
        return r;
    }

    validarIluminacion(iluminacion) {
        const nivelesPermitidos = ['buena', 'regular', 'mala', 'sin_iluminacion'];
        return nivelesPermitidos.includes(iluminacion) ? iluminacion : 'regular';
    }

    validarCreadoPor(creador) {
        const creadoresPermitidos = ['admin', 'comunidad', 'sistema'];
        return creadoresPermitidos.includes(creador) ? creador : 'admin';
    }

    tieneCoordenadasValidas() {
        return this.latitud !== null && this.longitud !== null;
    }

    esAccesible() {
        return this.tieneRampa || this.tieneSenalAuditiva || this.tieneSenalTactil;
    }

    nivelAccesibilidad() {
        let puntos = 0;
        if (this.tieneRampa) puntos++;
        if (this.tieneSenalAuditiva) puntos++;
        if (this.tieneSenalTactil) puntos++;
        if (this.iluminacion === 'buena') puntos++;

        if (puntos >= 3) return 'alto';
        if (puntos >= 2) return 'medio';
        return 'bajo';
    }

    verificar() {
        this.verificado = true;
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

    toJSON() {
        return {
            idZonaSegura: this.idZonaSegura,
            nombreZona: this.nombreZona,
            descripcion: this.descripcion,
            tipo: this.tipo,
            latitud: this.latitud,
            longitud: this.longitud,
            radio: this.radio,
            tieneRampa: this.tieneRampa,
            tieneSenalAuditiva: this.tieneSenalAuditiva,
            tieneSenalTactil: this.tieneSenalTactil,
            iluminacion: this.iluminacion,
            horarioDisponible: this.horarioDisponible,
            contactoEmergencia: this.contactoEmergencia,
            verificado: this.verificado,
            creadoPor: this.creadoPor,
            activo: this.activo,
            nivelAccesibilidad: this.nivelAccesibilidad(),
            createZonaSegura: this.createZonaSegura,
            updateZonaSegura: this.updateZonaSegura
        };
    }
}

module.exports = ZonaSegura;
