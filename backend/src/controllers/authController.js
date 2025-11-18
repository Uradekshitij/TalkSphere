import User from "../models/user.model.js"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const registerUser =async (req, res) => {
    try {
        const {name, email, password} = req.body;
        
        const isUserExist = await User.findOne({email});

        if(isUserExist) {
            return res.status(400).json({message: "User already exists!"});
        }

        const hashedPassword =await bcrypt.hash(password,10);
        const newUser = new User({
            name:name,
            email:email,
            password: hashedPassword
        });
        
        const token = jwt.sign({
            id: newUser._id,
        },process.env.JWT_SECRET);
        
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,      // true only in production
            sameSite: "lax",
            path: "/",
        });

        const response = await newUser.save();

        res.status(201).json({
            message: "User register successfuly!",
            user: {
                _id: response._id,
                email: response.email,
                fullName: response.fullName
            }
        });
        
    } catch (error) {
        console.log("Error: ",error.message);
        res.json({error: error.message});
    }
}

const login = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
        return res.status(400).json({ message: "Invalid email or password!" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(400).json({ message: "Invalid email or password!" });
    }

    const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

    // 🔥 Correct cookie setup
    res.cookie("token", token, {
        httpOnly: true,
        secure: false,         // use true in production only
        sameSite: "lax",
        path: "/",
    });

    res.status(200).json({
        message: "User login successfully",
        user: {
            id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    });
};

const logout = async (req, res) => {
    res.clearCookie("token");
    res.status(200).json({
        message: "User logged out Successfully"
    });
}

export default {registerUser, login, logout};