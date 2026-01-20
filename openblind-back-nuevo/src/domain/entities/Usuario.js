class Usuario {
    constructor({
        idUser,
        nameUsers,
        phoneUser,
        emailUser,
        passwordUser,
        userName,
        stateUser = 'activo',
        createUser,
        updateUser
    }) {
        this.idUser = idUser;
        this.nameUsers = nameUsers;
        this.phoneUser = phoneUser;
        this.emailUser = emailUser;
        this.passwordUser = passwordUser;
        this.userName = userName;
        this.stateUser = this.validarEstado(stateUser);
        this.createUser = createUser;
        this.updateUser = updateUser;
    }

    validarEstado(estado) {
        const estadosPermitidos = ['activo', 'inactivo', 'bloqueado', 'eliminado'];
        return estadosPermitidos.includes(estado) ? estado : 'activo';
    }

    esActivo() {
        return this.stateUser === 'activo';
    }

    bloquear() {
        this.stateUser = 'bloqueado';
        return this;
    }

    activar() {
        this.stateUser = 'activo';
        return this;
    }

    desactivar() {
        this.stateUser = 'inactivo';
        return this;
    }

    puedeIniciarSesion() {
        return this.stateUser === 'activo';
    }

    toJSON() {
        return {
            idUser: this.idUser,
            nameUsers: this.nameUsers,
            phoneUser: this.phoneUser,
            emailUser: this.emailUser,
            userName: this.userName,
            stateUser: this.stateUser,
            createUser: this.createUser,
            updateUser: this.updateUser
        };
    }
}

module.exports = Usuario;
