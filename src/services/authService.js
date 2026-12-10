import axios from "axios";
import { API_URL } from "../util/apiConfig";

export const login = async (data) => {
    const response = await axios.post(`${API_URL}/login`, data);
    return response;
};