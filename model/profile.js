const db = require("../utils/db")
const{DataTypes}= require("sequelize")
const profile = db.define("userProfile",{
    education:{
        type: DataTypes.STRING
    },
    skills:{
        type:DataTypes.STRING
    },
    experience:{
        type:DataTypes.STRING
    }
})

module.exports = profile