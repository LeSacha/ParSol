

'use client';

import { Button, Label, TextInput } from 'flowbite-react';



export default function ParentCreation() {
  
        






  return (
    <body className="h-dvh" >
    <form className="flex m-10 max-w-md flex-col gap-4">
      <div>
        <div className="mb-2 block">
          <Label htmlFor="email1" value="Votre email" />
        </div>
        <TextInput id="email1" type="email" placeholder="" required />
      </div>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="password1" value="Mot de passe" />
        </div>
        <TextInput id="password1" type="password" required />
      </div>
      <div>
      <div className="mb-2 block">
          <Label htmlFor="password2" value="Repeter mot de passe" />
        </div>
        <TextInput id="password2" type="password" required />
      </div>
      
      <Button  type="submit">Créer un compte</Button>
      <div className="flex justify-center">
      <Button size="md"> J'ai déjà un compte</Button>
      </div>
     
    </form>
    </body>
  );
}



