import { sequelize } from "../config/database.js";
import { DataTypes } from "sequelize";

export const PeliculaModel = sequelize.define("Pelicula", {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.STRING,
        allowNull: false
    },
    año: {
        type: DataTypes.INTEGER, 
    }, 
    gender: {
    type: DataTypes.ENUM('Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi', 'Romance'),
    allowNull: false
}},
{ 
    timestamps: false
}); 