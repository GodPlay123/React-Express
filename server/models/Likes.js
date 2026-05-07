module.exports = (sequelize, DataTypes) => {

    //Posts is the folder name you use to the model
    const Likes = sequelize.define("Likes")

    return Likes;
}