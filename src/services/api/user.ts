import { useApi } from "../../hooks/useApi";

const api = useApi();

// La meilleure version avec le useApi
export async function logIn(body: any) {
    try {
        const { data } = await api.post("/auth/signin", body);
        console.log("🚀 ~ logIn ~ data:", data);
        return data;
    } catch (error) {
        console.log(error);
    }
}

export async function getMe() {
    const { data } = await api.get<{ email: string; role: string; id: number }>(
        "/api/me"
    );
    return data;
}
