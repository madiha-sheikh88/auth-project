import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


//register controller
export const register = async (req, res) => {
  try {
    // recive data from frontend
    const { name, email, password } = req.body;

    //Validation
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    //check if user already exists
    const existingUser = await User.findOne({ email });

    //error message
    if (existingUser) {
      return res.status(409).json({
        message: "Email already exists"
      });
    }
    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);
  //save data to database
    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    res.status(201).json({
      message: "Registration successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

//login controller
export const login = async (req, res) => {
  try {
    //receive password and email from frontend
    const { email, password } = req.body;

    // validation 
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    //compare password with hash password stored in db
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    //generate jWT token and send it to the frontend
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

//set cookie with token in browser
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "development",
      // sameSite: "lax",
      // maxAge: 24 * 60 * 60 * 1000,
      path: "/"
    });

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        token: token
      }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

//logout controller
export const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "development",
    // sameSite: "lax",
    path: "/"
  });

  res.json({
    message: "Logged out successfully"
  });
};

// get profile controller
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      user
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};