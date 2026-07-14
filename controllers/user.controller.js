import axios from "axios";
// import {storeDomain, getDomain} from "../database/db.js";
import {handleError} from "../utils/user.utils.js"

const rootDomain = ".stack5.us.konnectify.dev";
const path = "/ipaas/api";
const orgId = 4 //19; // prestaging - 48
const projectId = 4 //19;


export const register = async(req, res) => {
    try {
        const {domain, email, password, name, website} = req.body;
        const payload = {
            domain,
            email,
            password,
            name,
            website,
            orgId,
            projectId
        };
        const url = `https://${domain}${path}/auth/register/service`;
        const registerResponse = await axios.post(url, payload);
        const accessToken = registerResponse.data.accessToken;
        console.log("access token",accessToken);
        // await verifyEmail(domain, accessToken)
        res.status(201).json({accessToken:accessToken});
    } catch (error) {
        console.log("Error in registering user", error);
        const err = handleError(error, "Failed to register user");
        res.status(err.status).json({message: err.message});
    }
}

export const login = async(req,res) => {
    console.log("req", req);
    try {
        const {email, password, domain} = req.body;
        if(!domain){
            res.status(500).json({message:"Domain not found"});
        }
        const url = `https://${domain}${rootDomain}${path}/auth/login/service`;
        const payload = {
            email,
            password,
            orgId
        };
        const loginResponse = await axios.post(url, payload);
        res.status(200).json({accessToken: loginResponse.data.accessToken});
    } catch (error) {
        console.log("Failed to login", error);
        const err = handleError(error, "Failed to login");
        res.status(err.status).json({message: err.message});
    }
}

export const logout = async(req,res) => {
    try {
        const { domain} = req.body;
        if(!domain){
            res.status(500).json({message:"Domain not found"});
        }
        const url = `https://${domain}${rootDomain}${path}/auth/logout`;
        const logoutResponse = await axios.post(url, {});
        res.status(200).json({mesasge: logoutResponse.data.message});
    } catch (error) {
        console.log("Failed to logout", error);
        const err = handleError(error, "Failed to logout");
        res.status(err.status).json({message: err.message});
    }
}

export const billingPlans = async(req, res) => {
    try {
        const {domain, token} = req.body;
        const url = `https://${domain}${rootDomain}${path}/billing/plans`;
        const billingPlanResponse = await axios.get(url,{
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        console.log("res", billingPlanResponse)
        res.status(200).json({data:billingPlanResponse.data});
    } catch (error) {
        console.log("Error in fetching billing plans", error);
        const err = handleError(error, "Failed to fetch billing plan");
        res.status(err.status).json({message: err.message});
    }
}

export const getBootstrapToken = async(req,res) => {
    try {
        const {email, password, domain} = req.body;
        if(!domain){
            res.status(500).json({message:"Domain not found"});
        }
        const url = `https://${domain}${rootDomain}${path}/auth/bootstrap-token`;
        const payload = {
            email,
            password
        };
        const bootstrapTokenResponse = await axios.post(url, payload);
        console.log("res", bootstrapTokenResponse.data.token);
        res.status(200).json({token: bootstrapTokenResponse.data.token});
    } catch (error) {
        console.log("Failed to get bootstrap token", error);
        const err = handleError(error, "Failed to get bootstrap token");
        res.status(err.status).json({message: err.message});
    }
}

export const getSession = async(req,res) => {
    try {
        const {domain, token} = req.body;
        if(!domain){
            res.status(500).json({message:"Domain not found"});
        }
        const url = `https://${domain}${rootDomain}${path}/sessions/me`;

        const sessionResponse = await axios.get(url, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        console.log("res", sessionResponse.data);
        res.status(200).json({data: sessionResponse.data});
    } catch (error) {
        console.log("Failed to get session", error);
        const err = handleError(error, "Failed to get session");
        res.status(err.status).json({message: err.message});
    }
}

export const test = async(req,res) => {
    try {
        res.status(200).json({message:"This is sent from backend"})
    } catch (error) {
        console.log("error in test", error);
        res.status(500).json({message: "Failed test endpoint"});
    }
}

// const verifyEmail = async(domain,token) => {
//     try {
//         if(!domain){
//             res.status(500).json({message:"Domain not found"});
//         }
//         const url = `https://${domain}${path}/auth/verify-email`;

//         const verifyResponse = await axios.post(url, {token:token}, {
//             headers: {
//                 Authorization: `Bearer ${token}`
//             }
//         });
//         console.log("res", verifyResponse.data);
//         res.status(200).json({data: verifyResponse.data});
//     } catch (error) {
//         console.log("Error in verifying email", error);
//         throw error
//         // res.status(500).json({message: "Error in verifying email"});
//     }
// }