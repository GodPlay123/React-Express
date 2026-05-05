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

    // Users.associate = (models) => {
    //     // Comments name from Comments.js and onDelete so once the post delte all the comment delete
    //     Users.hasMany(models.Posts, {
    //         onDelete: "cascade", 
    //     })
    // }

    return Users;
}