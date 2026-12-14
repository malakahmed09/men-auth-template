const User = require('../models/user')
const bcrypt = require('bcrypt')

let home = (req, res) => {
    res.render('home.ejs' , {
        user: req.session.user
    })
}

let signUp = (req, res) => {
    res.render('auth/sign-up.ejs' , {
        title: 'Sign Up'
    })
}

let signUpForm = async (req, res) => {
    const userInDatabase = await User.findOne({ username: req.body.username })

    if (userInDatabase) {
        return res.send('Username already taken')
    }

    if (req.body.password !== req.body.confirmPassword) {
        return res.send('Password and Confirm Password must match!')
    }

    const hashedPassword = bcrypt.hashSync(req.body.password, 10)
    req.body.password = hashedPassword


    const user = await User.create(req.body)
    res.send(`Thanks for signing up ${user.username}`)
}

let signIn = (req, res) => {
    res.render('auth/sign-in.ejs' , {
        title: 'Sign In'
    })
}

let signInForm = async (req, res) => {
    const userInDatabase = await User.findOne({ username: req.body.username })
    if (!userInDatabase) {
        return res.send("Login failed. Please try again.")
    }

    const validPassword = bcrypt.compareSync(
        req.body.password,
        userInDatabase.password
    )
    if (!validPassword) {
        return res.send('Login failed. Please try again.')
    }

    req.session.user = {
        username: userInDatabase.username,
        _id: userInDatabase._id
    }

    res.redirect('/')
}

let signOut = (req, res)=>{
    req.session.destroy();
    res.redirect("/");
}

let showDashboard = (req, res) => {

    if (!req.session.user) {
        return res.redirect('/auth/sign-in')
    } 
    
    res.render('dashboard.ejs' , {
        user: req.session.user
    })
}
module.exports = {
    home, signUp, signUpForm, signIn, signInForm, signOut, showDashboard
}