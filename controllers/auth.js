const User = require('../models/user')
const bcrypt = require('bcrypt')

let home = (req,res)=>{
    res.render('home.ejs')
}

let signUp = (req,res)=>{
    res.render('auth/sign-up.ejs')
}

let signUpForm = async (req,res)=>{
    const userInDatabase = await User.findOne({ username: req.body.username})

    if (userInDatabase){
        return res.send('Username already taken')
    }

    if (req.body.password !== req.body.confirmPassword){
        return res.send ('Password and Confirm Password must match!')
    }

    const hashedPassword = bcrypt.hashSync(req.body.password, 10)
    req.body.password = hashedPassword


    await User.create(req.body)
    res.send(`Thanks for signing up ${user.username}`)
}


let signIn = (req,res)=>{
    res.render('auth/sign-in.ejs')
}

let signInForm = async (req,res)=>{
    res.send('Signed In')
}

module.exports = {
    home, signUp , signUpForm , signIn , signInForm
}