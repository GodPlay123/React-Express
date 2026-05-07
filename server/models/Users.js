module.exports = (sequelize, DataTypes) => {

    //Posts is the folder name you use to the model
    const Users = sequelize.define("Users", {

        username : {
            type : DataTypes.STRING,
            allowNull : false
        },

        password : {
            type : DataTypes.STRING,
            allowNull : false
        }
    })

    Users.associate = (models) => {
        // Likes name from Likes.js and onDelete so once the post delte all the Likes delete
        Users.hasMany(models.Likes, {
            onDelete: "cascade", 
        })
    }

    return Users;
}