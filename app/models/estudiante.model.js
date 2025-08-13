module.exports = (sequelize, Sequelize) => {
    const Estudiante = sequelize.define("estudiante", {
            id_estudiante:{
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            nombre: {
                type: Sequelize.STRING
            },
            carne: {
                type: Sequelize.STRING
            },
            correo: { 
                type: Sequelize.STRING
            }
    });
    return Estudiante;
};