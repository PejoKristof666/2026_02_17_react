const { Sequelize, DataTypes } = require('sequelize')

const handler = new Sequelize('2026_02_17','root','',{
    dialect: 'mysql',
    host: 'localhost'
})

const userTable = handler.define('userTable', {
    ID:{
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
        type: DataTypes.INTEGER
    },
    username:{
        allowNull: false,
        type: DataTypes.STRING
    },
    password:{
        allowNull: false,
        type: DataTypes.STRING
    },
    email:{
        allowNull: false,
        type: DataTypes.STRING
    },
    birthYear:{
        allowNull: false,
        type: DataTypes.INTEGER
    }
})

exports.userTable = userTable