import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import sgMail from "@sendgrid/mail";

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export const signupUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({
                message: "User has already registered with this email!"
            });
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashPassword,
            role: role || 'user'
        });

        // Send welcome email
        if (process.env.SENDGRID_API_KEY && process.env.SENDGRID_ADMIN_EMAIL) {
            const msg = {
                to: email,
                from: process.env.SENDGRID_ADMIN_EMAIL,
                subject: 'Welcome to Kaartik\'s Store!',
                text: `Hi ${name},\n\nWelcome to Kaartik's Store! We're thrilled to have you on board. Start exploring our products today.\n\nBest regards,\nThe Kaartik's Store Team`,
                html: `<strong>Hi ${name},</strong><br><br>Welcome to Kaartik's Store! We're thrilled to have you on board. Start exploring our products today.<br><br>Best regards,<br>The Kaartik's Store Team`,
            };
            try {
                await sgMail.send(msg);
                console.log('Welcome email sent successfully');
            } catch (error) {
                console.error('Error sending welcome email:', error);
                if (error.response) {
                    console.error(error.response.body);
                }
            }
        } else {
             console.log('SendGrid API key or Admin Email not configured, skipping welcome email.');
        }

        res.json({ message: "User registered successfully", user: { id: user._id, name: user.name, email: user.email } });

    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};

// Login User
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if user already exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        // Compare password
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        //Genrate JWT Token
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );
        res.json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};