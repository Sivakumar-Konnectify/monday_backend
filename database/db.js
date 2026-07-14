import { SecureStorage } from '@mondaycom/apps-sdk';

const secureStorage = new SecureStorage();

export const storeDomain = async(domain) => {
    try {
        await secureStorage.set("domain", domain); 
        console.log("domain saved successfully"); 
    } catch (error) {
        console.log("Error in storing domain");
        throw error
    }
}

export const getDomain = async() => {
    try {
        const domain = await secureStorage.get("domain"); 
        console.log("domain saved successfully", domain); 
    } catch (error) {
        console.log("Error in storing domain");
        throw error
    }
}