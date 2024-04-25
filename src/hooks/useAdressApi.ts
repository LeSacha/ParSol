import axios, { AxiosInstance } from "axios";

export function useAdressApi() {

    //const headers = { 'Access-Control-Allow-Origin': '*' };

    const adressApi: AxiosInstance = axios.create({
        baseURL: import.meta.env.VITE_ADRESS_API_BASE_URL,
        //headers
    })
    
    // //Passe ici juste avant l'envoi de la requête
    // adressApi.interceptors.request.use((config) => {
    //     //Ajouter le Token dans le header
    //     const token = localStorage.getItem("accessToken");
    //     token ? config.headers['Authorization'] = "Bearer " + token : ''
    //     return config;
    // })
    
    //Passe ici juste à la reception de la requête
    adressApi.interceptors.response.use(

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

    return adressApi;
}