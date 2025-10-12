import e from "express";
import userModel from "../models/userModel.js";

export const getUserData = async (req, res) => {
    try {
        const {userId} = req.body;
        const user = await userModel.findById(req.body.userId).select("-password -resetOtp -resetOtpExpiryAt -verifyOtp -verifyOtpExpiryAt");
        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }
        return res.json({ success: true, userData: {
            name: user.name,
            isAccountVerified: user.isAccountVerified
        } });
    } 
    catch (error) {
        return res.json({ success: false, message: error.message });
    }
}