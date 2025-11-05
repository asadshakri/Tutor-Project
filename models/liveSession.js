const sequelize= require('sequelize');
const db=require('../utils/db-connection');

const LiveSession=db.define("live_sessions",{
    id:{
        type:sequelize.INTEGER,
        primaryKey:true,
        autoIncrement:true,
        allowNull:false
    },
    type:{
        type:sequelize.STRING,
        allowNull:false


    },
    unique_id:{
        type:sequelize.STRING,
        allowNull:false
    },
    userurl:{
        type:sequelize.TEXT,
        allowNull:false
    }
},
{
    freezeTableName:true
}
  
);

module.exports=LiveSession;