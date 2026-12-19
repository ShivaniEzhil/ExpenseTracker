const {Sequelize} = require('sequelize');


const sequelize = new Sequelize('expensetracker', 'root', 'Your_Password', {
    host: 'localhost',
    dialect: 'mysql'
});

(async()=>{
    try {
        await sequelize.authenticate();
        console.log("Connected to the table");
    } catch (error) {
        console.log(error);
    }
})()


module.exports = sequelize;