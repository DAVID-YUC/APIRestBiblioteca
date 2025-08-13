const db = require("../models");
const Prestamo = db.prestamos;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if (!req.body.id_libro) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    const prestamos = {
        id_libro: req.body.id_libro,
        id_estudiante: req.body.id_estudiante,
        fecha: req.body.fecha,
        devolucion: req.body.devolucion,
        status: req.body.status ? req.body.status : false
    };

    Prestamo.create(prestamos)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while creating the Loan."
            });
        });
};

exports.findAll = (req, res) => {
    const id_libro = req.query.id_libro;
    var condition = id_libro ? { id_libro: { [Op.iLike]: `%${id_libro}%` } } : null;

    Prestamo.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving Loans."
            });
        });
};

exports.findOne = (req, res) => {
    const id = req.params.id;

    Prestamo.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving Loan with id=" + id
            });
        });
};

exports.update = (req, res) => {
    const id = req.params.id;

    Prestamo.update(req.body, {
        where: { id_prestamo: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Loan was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update Loan with id=${id}. Maybe Loan was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Loan with id=" + id
            });
        });
};

exports.delete = (req, res) => {
    const id = req.params.id;

    Prestamo.destroy({
        where: { id_prestamo: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Loan was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete Loan with id=${id}. El Prestamo no fue encontado!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete Tutorial with id=" + id
            });
        });
};

exports.deleteAll = (req, res) => {
    Prestamo.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} Loans were deleted successfully!` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while removing all Loans."
            });
        });
};

exports.findAllStatus = (req, res) => {
    Prestamo.findAll({ where: { status: true } })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving Loan."
            });
        }); 
};