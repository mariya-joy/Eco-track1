import asyncHandler from "../middleware/asyncHandler.js";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

// Test route for POST
const authPostTest = asyncHandler(async (req, res) => {
	const { test } = req.body;
	console.log(test);
	res.status(200).json({ message: `ROUTE /authPostTest IS WORKING ${test}` });
});

// Test route for GET
const authTest = asyncHandler(async (req, res) => {
	res.status(200).json({ message: `ROUTE /authTest IS WORKING` });
});

// Create new user
const createUser = asyncHandler(async (req, res) => {
	try {
		const { fname, lname, email, password, image, phone, city, country } = req.body;

		let modImage = image || "profile.jpg";
		let modCity = city || "Prayagraj";
		let modCountry = country || "India";

		const user = new User({
			fname,
			lname,
			email,
			password,
			image: modImage,
			city: modCity,
			country: modCountry,
		});

		if (phone) user.phone = phone;

		await user.save();

		res.status(200).json({ message: "User created successfully" });
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "Internal Server Error" });
	}
});

// Login user or admin
const loginUser = asyncHandler(async (req, res) => {
	const { email, password } = req.body;

	// --- Admin login ---
	if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
  const adminUser = {
    _id: "admin",
    fname: "Admin",
    lname: "User",
    email: process.env.ADMIN_EMAIL,
    role: "admin",
    isAdmin: true, 
  };

const token = jwt.sign(
  { userId: adminUser._id, isAdmin: true }, // <-- include isAdmin
  process.env.JWT_SECRET,
  { expiresIn: "30d" }
);


  return res.status(200).json({
    ...adminUser,
    token,
  });
}


	// --- Regular user login ---
	const user = await User.findOne({ email });

	if (user && (await user.matchPassword(password))) {
		const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
			expiresIn: "30d",
		});

		res.status(200).json({
			_id: user._id,
			fname: user.fname,
			lname: user.lname,
			email: user.email,
			isAdmin: false, // <-- added
			token,
		});
	} else {
		res.status(401).json({ message: "Invalid Email or Password" });
	}
});

// Logout user
const logoutUser = (req, res) => {
	res.cookie("jwt", "", {
		httpOnly: true,
		expires: new Date(0),
	});
	res.status(200).json({ message: "Logged out Successfully" });
};

export { createUser, loginUser, logoutUser, authTest, authPostTest };
