class PreferenciasUsuario {
    constructor({
        idPreferencia,
        idUser,
        velocidadVoz = 'normal',
        volumenVoz = 80,
        idIdioma,
        nivelDetalleInstrucciones = 'intermedio',
        frecuenciaActualizacion = 5,
        alertasVibracion = true,
        contrasteAlto = false,
        tamanoTexto = 'mediano',
        compartirUbicacion = true,
        notificacionesEmergencia = true,
        createPreferencia,
        updatePreferencia
    }) {
        this.idPreferencia = idPreferencia;
        this.idUser = idUser;
        this.velocidadVoz = this.validarVelocidadVoz(velocidadVoz);
        this.volumenVoz = this.validarVolumen(volumenVoz);
        this.idIdioma = idIdioma;
        this.nivelDetalleInstrucciones = this.validarNivelDetalle(nivelDetalleInstrucciones);
        this.frecuenciaActualizacion = this.validarFrecuencia(frecuenciaActualizacion);
        this.alertasVibracion = alertasVibracion !== false;
        this.contrasteAlto = contrasteAlto === true;
        this.tamanoTexto = this.validarTamanoTexto(tamanoTexto);
        this.compartirUbicacion = compartirUbicacion !== false;
        this.notificacionesEmergencia = notificacionesEmergencia !== false;
        this.createPreferencia = createPreferencia;
        this.updatePreferencia = updatePreferencia;
    }

    validarVelocidadVoz(velocidad) {
        const velocidadesPermitidas = ['lenta', 'normal', 'rapida'];
        return velocidadesPermitidas.includes(velocidad) ? velocidad : 'normal';
    }

    validarVolumen(volumen) {
        const vol = parseInt(volumen);
        if (isNaN(vol)) return 80;
        if (vol < 0) return 0;
        if (vol > 100) return 100;
        return vol;
    }

    validarNivelDetalle(nivel) {
        const nivelesPermitidos = ['basico', 'intermedio', 'detallado'];
        return nivelesPermitidos.includes(nivel) ? nivel : 'intermedio';
    }

    validarFrecuencia(frecuencia) {
        const frec = parseInt(frecuencia);
        if (isNaN(frec) || frec < 1) return 5;
        if (frec > 60) return 60;
        return frec;
    }

    validarTamanoTexto(tamano) {
        const tamanosPermitidos = ['pequeno', 'mediano', 'grande', 'extragrande'];
        return tamanosPermitidos.includes(tamano) ? tamano : 'mediano';
    }

    aumentarVolumen(incremento = 10) {
        this.volumenVoz = this.validarVolumen(this.volumenVoz + incremento);
        return this;
    }

    disminuirVolumen(decremento = 10) {
        this.volumenVoz = this.validarVolumen(this.volumenVoz - decremento);
        return this;
    }

    activarModoAccesibilidadMaxima() {
        this.velocidadVoz = 'lenta';
        this.volumenVoz = 100;
        this.nivelDetalleInstrucciones = 'detallado';
        this.alertasVibracion = true;
        this.contrasteAlto = true;
        this.tamanoTexto = 'extragrande';
        return this;
    }

    toJSON() {
        return {
            idPreferencia: this.idPreferencia,
            idUser: this.idUser,
            velocidadVoz: this.velocidadVoz,
            volumenVoz: this.volumenVoz,
            idIdioma: this.idIdioma,
            nivelDetalleInstrucciones: this.nivelDetalleInstrucciones,
            frecuenciaActualizacion: this.frecuenciaActualizacion,
            alertasVibracion: this.alertasVibracion,
            contrasteAlto: this.contrasteAlto,
            tamanoTexto: this.tamanoTexto,
            compartirUbicacion: this.compartirUbicacion,
            notificacionesEmergencia: this.notificacionesEmergencia,
            createPreferencia: this.createPreferencia,
            updatePreferencia: this.updatePreferencia
        };
    }
}

module.exports = PreferenciasUsuario;
