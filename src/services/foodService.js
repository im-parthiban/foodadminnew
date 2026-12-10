import axios from "axios";
import { API_URL } from "../util/apiConfig";

const FOODS_URL = `${API_URL}/foods`;

const authHeader = () => ({
    Authorization: `Bearer ${localStorage.getItem("token")}`
});

// If the token is missing, expired or invalid, go back to the login page
const handleAuthError = (error) => {
    const status = error.response?.status;
    if (status === 401 || status === 403) {
        localStorage.removeItem("token");
        window.location.href = "/login";
    }
};

export const addFood = async (foodData, image) => {
    const formData = new FormData();
    formData.append("food", JSON.stringify(foodData));
    formData.append("file", image);

    try {
        await axios.post(FOODS_URL, formData, { headers: authHeader() });
    } catch (error) {
        console.log("Error adding food", error);
        handleAuthError(error);
        throw error;
    }
};

export const getFoodList = async () => {
    try {
        const response = await axios.get(FOODS_URL);
        return response.data;
    } catch (error) {
        console.log("Error fetching food list", error);
        throw error;
    }
};

export const deleteFood = async (foodId) => {
    try {
        const response = await axios.delete(`${FOODS_URL}/${foodId}`, { headers: authHeader() });
        return response.status === 204;
    } catch (error) {
        console.log("Error while deleting the food.", error);
        handleAuthError(error);
        throw error;
    }
};