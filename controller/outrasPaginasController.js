const userImage = require('../server/models/UserImage');
const mongoose = require('mongoose')

const TermsandConditions = async function (req, res) {
  if (!req.isAuthenticated()) {
    console.log("Não tem acesso a esta pagina!");
    return res.redirect("/");
}else{
    const id = req.user._id;
    try {
        const User_id = id;
        const imagem = await userImage.findOne({ User_id: User_id});
        
        res.render('TermsandConditions',{imagem:imagem});

    } catch (error) {
        console.log(error);
    }
  }
}

const aboutus = async function (req, res) {
  if (!req.isAuthenticated()) {
    console.log("Não tem acesso a esta pagina!");
    return res.redirect("/");
}else{
    const id = req.user._id;
    try {
        const User_id = id;
        const imagem = await userImage.findOne({ User_id: User_id});
        
        res.render('aboutus',{imagem:imagem});

    } catch (error) {
        console.log(error);
    }
  }
}

const tournaments = async function (req, res) {
  if (!req.isAuthenticated()) {
    console.log("Não tem acesso a esta pagina!");
    return res.redirect("/");
}else{
    const id = req.user._id;
    try {
        const User_id = id;
        const imagem = await userImage.findOne({ User_id: User_id});
        
        res.render('tournaments',{imagem:imagem});

    } catch (error) {
        console.log(error);
    }
  }
}

const forum = async function (req, res) {
  if (!req.isAuthenticated()) {
    console.log("Não tem acesso a esta pagina!");
    return res.redirect("/");
}else{
    const id = req.user._id;
    try {
        const User_id = id;
        const imagem = await userImage.findOne({ User_id: User_id});
        
        res.render('forum',{imagem:imagem});

    } catch (error) {
        console.log(error);
    }
  }
}


const index = async function (req, res) {
  if (!req.isAuthenticated()) {
    console.log("Não tem acesso a esta pagina!");
    return res.redirect("/");
}else{
    const id = req.user._id;
    try {
        const User_id = id;
        const imagem = await userImage.findOne({ User_id: User_id});
        
        res.render('index',{imagem:imagem});

    } catch (error) {
        console.log(error);
    }
  }
}

const MobileAPP = async function (req, res) {
  if (!req.isAuthenticated()) {
    console.log("Não tem acesso a esta pagina!");
    return res.redirect("/");
}else{
    const id = req.user._id;
    try {
        const User_id = id;
        const imagem = await userImage.findOne({ User_id: User_id});
        
        res.render('MobileApp',{imagem:imagem});

    } catch (error) {
        console.log(error);
    }
  }
}

const plans = async function (req, res) {
  if (!req.isAuthenticated()) {
    console.log("Não tem acesso a esta pagina!");
    return res.redirect("/");
}else{
    const id = req.user._id;
    try {
        const User_id = id;
        const imagem = await userImage.findOne({ User_id: User_id});
        
        res.render('plans',{imagem:imagem});

    } catch (error) {
        console.log(error);
    }
  }
}

const cart = async function (req, res) {
  if (!req.isAuthenticated()) {
    console.log("Não tem acesso a esta pagina!");
    return res.redirect("/");
}else{
    const id = req.user._id;
    try {
        const User_id = id;
        const imagem = await userImage.findOne({ User_id: User_id});
        
        res.render('cart',{imagem:imagem});

    } catch (error) {
        console.log(error);
    }
  }
}

const cart2 = async function (req, res) {
  if (!req.isAuthenticated()) {
    console.log("Não tem acesso a esta pagina!");
    return res.redirect("/");
}else{
    const id = req.user._id;
    try {
        const User_id = id;
        const imagem = await userImage.findOne({ User_id: User_id});
        
        res.render('cart2',{imagem:imagem});

    } catch (error) {
        console.log(error);
    }
  }
}

const cart3 = async function (req, res) {
  if (!req.isAuthenticated()) {
    console.log("Não tem acesso a esta pagina!");
    return res.redirect("/");
}else{
    const id = req.user._id;
    try {
        const User_id = id;
        const imagem = await userImage.findOne({ User_id: User_id});
        
        res.render('cart3',{imagem:imagem});

    } catch (error) {
        console.log(error);
    }
  }
}


module.exports = {TermsandConditions,aboutus,tournaments,forum,index,MobileAPP,plans,cart,cart2,cart3}