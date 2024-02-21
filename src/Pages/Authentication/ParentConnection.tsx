'use client';

import { Button, Label, TextInput } from 'flowbite-react';
import { useNavigate } from 'react-router-dom';

export default function ParentConnection() {


    const navigate = useNavigate();
    
    return(
    <form className="flex max-w-md flex-col gap-4">
    <div>
      <div className="mb-2 block">
        <Label htmlFor="email1" value="Votre mail" />
      </div>
      <TextInput id="email1" type="email" placeholder="" required />
    </div>
    <div>
      <div className="mb-2 block">
        <Label htmlFor="password1" value="Mot de passe" />
      </div>
      <TextInput id="password1" type="password" required />
    </div>
    <div className="flex items-center gap-2">
     
    </div>
    <Button onClick={() => navigate ("/authentication/ParentConnection")} type="submit">Confirmer</Button>
  </form>
    )
}