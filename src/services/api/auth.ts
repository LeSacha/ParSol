import axios from "axios";

export async function refreshTokenn() {

    const refreshToken = localStorage.getItem('refresh-token')
    const headers = { Authorization : "Bearer " + refreshToken }

    try {
        const {data} = await axios.get(import.meta.env.VITE_API_BASE_URL + 'api/refreshToken', {headers});
        console.log(data)
        return data;
    } catch (error) {
        console.log(error)
    }
}