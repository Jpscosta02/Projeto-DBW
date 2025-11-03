const userImage = require('../server/models/UserImage');
const mongoose = require('mongoose');

const AccountGet = async function (req, res) {
    if (!req.isAuthenticated()) {
        console.log("Não tem acesso a esta pagina!");
        return res.redirect("/");
    }else{
        const Username = req.user.username;
        const Email = req.user.email;
        const id = req.user._id;
        try {
            const User_id = id;
            const imagem = await userImage.findOne({ User_id: User_id});
            
            res.render('Account',{username:Username,email:Email,ID:id,imagem:imagem});

        } catch (error) {
            console.log(error);
        }
    }
}

const AccountPost = function (req,res){
    if (!req.isAuthenticated()) {
        console.log("Não tem acesso a esta pagina!");
        return res.redirect("/");
    }else{
      res.render('Account');
    }
}

const AccountLogout = function (req,res){
    req.logout(function (err) {
        if (err) {
            return next(err);
        }
        res.redirect("/");
        });
}

const AccountImageUpload = async function (req,res){
    try {
        if (!req.isAuthenticated()) {
            console.log("Não tem acesso a esta pagina!");
            return res.redirect("/");
        }else{
            const id = req.user._id;
            const avatar = req.file.filename;

            const User_id = id;

            const novaImagem = new userImage({
                User_id,
                avatar
            });

            await novaImagem.save();

            res.redirect('/Account');

        }
    } catch (error) {
        console.log(error);
    }
}

const AccountImageUpadte = async function (req,res){
    try {
        if (!req.isAuthenticated()) {
            console.log("Não tem acesso a esta pagina!");
            return res.redirect("/");
        }else{
            const id = req.user._id;
            const avatar = req.file.filename;

            const User_id = id;

            const Update  = await userImage.updateOne({User_id: User_id},{$set: {avatar: avatar }});

            res.redirect('/Account');

        }
    } catch (error) {
        console.log(error);
    }
}



module.exports = {AccountGet,AccountPost,AccountImageUpload,AccountLogout,AccountImageUpadte}