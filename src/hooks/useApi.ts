import axios, { AxiosInstance } from "axios";
import { refreshTokenn } from "../services/api/auth";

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
        const token = localStorage.getItem("accessToken");
        // const token =  import.meta.env.VITE_TOKEN
        console.log("🚀 ~ api.interceptors.request.use ~ token:", token)
        //const token = "coucou"
        token ? config.headers['Authorization'] = "Bearer "+ token : ''
        return config;
    })
    
    //Passe ici juste à la reception de la requête
    api.interceptors.response.use(

        (response:any) => response,

        async (error:any) => {

            if(error.response && error.response.status === 401) { 


                const originalRequest = error.config;
                // pour éviter boucle infinie du refreshToken
                if (!originalRequest._retry) {
                    originalRequest._retry = true;
                }
                
                // Récupérer le RefreshToken dans le localstorage
                const refreshToken = localStorage.getItem('refreshToken');               
                
                if (refreshToken) { 
                    try {                    
                        // On va l'ajouter le token dans le Header      

                        const result = await refreshTokenn();

                        localStorage.setItem('accessToken', result.data.tokens.accessToken);
                        localStorage.setItem('refreshToken', result.data.tokens.refreshToken);

                        originalRequest.headers['Authorization'] = 'Bearer' + result.data.tokens.accessToken;

                        return axios(originalRequest);
                        
                    } catch (error) {
                        localStorage.removeItem('accessToken');
                        localStorage.removeItem('refreshToken');
                        console.log(error)
                        window.location.href="/authentication/signin";
                    }



                } else {
                    window.location.href="/authentication/signin";
                }
             
            }

            if(error.response && error.response.status === 500) {                
            }
            
            return Promise.reject(error)
        }
    )

    return api;
}