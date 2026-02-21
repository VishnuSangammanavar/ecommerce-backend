const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../../models/User');

const registerUser = async (req, res) => {
    try {
        const { userName, email, password } = req.body;

        const checkUser = await User.find({email});
        if(checkUser) {
            return res.json({success: false, message: 'user already exits with the same email, pls try again'});
        }

        const hashPassword = bcrypt(password, 12);

        const newUser = new User({
            userName,
            email,
            password: hashPassword
        })

        await newUser.save();
        res.status(201).json({
            success: true,
            message: 'Registration succesfull'
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Some error occured'
        })
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const checkUser = await User.find({email});
        if(!checkUser) {
            return res.json({success: false, message: 'Your doesn\'t exists, pls register'});
        }

        const checkPasswordMatch = await bcrypt.compare(password, checkUser.password);

        if(!checkPasswordMatch) {
            return res.json({success: false, message: 'Incorrect password, pls try again'});
        }

        const token = jwt.sign(
            {
                id: checkUser._id,
                role: checkUser.role,
                email: checkUser.email,
                userName: checkUser.userName
            },
            process.env.CLIENT_SECRET_KEY,
            {expiresIn: '60m'}
        )

        res.cookie('token', token, {httpOnly: true, secure: false}).json({
            success: true, message: 'Loged in successfully', user: {
                email: checkUser.email,
                role: checkUser.role,
                id: checkUser._id,
                userName: checkUser.userName
            },
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured"
        })
    }
}

const logoutUser = async (req, res) => {
    res.clearCookie('token').json({
        success: true,
        message: 'Logout successfull!'
    })
}

// Middleware
const authMiddleware = async(req, res, next) => {
    const token = req.cookies.token;

    if(!token) return res.status(401).json({
        success: false,
        message: 'Unauthorized user'
    })

    try {
        const decoded = jwt.verify(token, process.env.CLIENT_SECRET_KEY);
        req.user = decoded;
        next()
    } catch (error) {
        res.status(401).json({
            success: false,
            message: 'Unauthorized user'
        })
    }
}

module.exports = { registerUser, loginUser, logoutUser, authMiddleware }