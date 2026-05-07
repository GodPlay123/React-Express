module.exports = (sequelize, DataTypes) => {

    //Posts is the folder name you use to the model
    const Posts = sequelize.define("Posts", {
        
            title : {
            type : DataTypes.STRING,
            allowNull : false

        },
            postText : {
            type : DataTypes.STRING,
            allowNull : false

        },
            username : {
            type : DataTypes.STRING,
            allowNull : false

        }
    })

    Posts.associate = (models) => {
        // Comments name from Comments.js and onDelete so once the post delte all the comment delete
        Posts.hasMany(models.Comments, {
            onDelete: "cascade", 
        })        
        
        Posts.hasMany(models.Likes, {
            onDelete: "cascade", 
        })
    }

    

    return Posts;
}