import { createContext } from "react";

export const UserContext = createContext<null|{ email: string; role: string; id: number }>(null);

 