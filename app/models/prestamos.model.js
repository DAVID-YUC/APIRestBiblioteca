module.exports = (sequelize, Sequelize) => {
    const Prestamo = sequelize.define("prestamo", {
            id_prestamo:{
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            id_libro: {
                type: Sequelize.INTEGER 
            },
            id_estudiante: {
                type: Sequelize.INTEGER
            },
            fecha: { 
                type: Sequelize.DATE
            },
            devolucion: { 
                type: Sequelize.DATE
            }
    });
    return Prestamo;
};