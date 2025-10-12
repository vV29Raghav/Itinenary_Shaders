//to get userID everywhere we need to get that from token os thatswahy we are using this middleware
import jwt from 'jsonwebtoken';

const userAuth = (req, res, next) => {
    const token = req.cookies?.token;//? is safety if token is undefined
    if(!token) {
        return res.json({ success: false, message: "Unauthorized: Login Again" });
    }
    try{
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);
        if(tokenDecode.id) {
            req.body.userId = tokenDecode.id;//it send to body and then next controller can use it
        }
        else {
            return res.json({ success: false, message: "Unauthorized: Login Again" });
        }

        next();
    }

    catch(error) {
        return res.status(401).json({ success: false, message: error.message });
    }
}

export default userAuth;