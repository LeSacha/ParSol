import axios, { AxiosInstance } from "axios";

export function useApi() {

    console.log("🚀 ~ useApi ~ baseURL:", import.meta.env.VITE_API_BASE_URL)

    //const headers = { 'Access-Control-Allow-Origin': '*' };

    const api: AxiosInstance = axios.create({
        baseURL: import.meta.env.VITE_API_BASE_URL,
        //headers
    })
        
    
    //Passe ici juste avant l'envoi de la requête
    api.interceptors.request.use((config) => {
        //Ajouter le Token dans le header
        // const token = localStorage.getItem("accessToken");
        const token =  import.meta.env.VITE_TOKEN
        console.log("🚀 ~ api.interceptors.request.use ~ token:", token)
        //const token = "coucou"
        token ? config.headers['Authorization'] = "Bearer "+ token : ''
        return config;
    })
    
    //Passe ici juste à la reception de la requête
    api.interceptors.response.use(

        (response) => response,

        async (error) => {

            if(error.response && error.response.status === 401) { 
                // Récupérer le Refresh Token dans le localstorage
                // On va ajouter dans le header le RefreshToken
                // On envoi la requête http://localhost:3000/refreshToken
                // Stocker les RefreshToken en localtorage
                // On ajoute le nouveau token dans le header
                // On rappelle la requête originel
            }

            if(error.response && error.response.status === 500) { }

            return Promise.reject(error)
        }

    )

    return api;
}