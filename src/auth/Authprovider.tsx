/* eslint-disable react-refresh/only-export-components */
import { login, type User } from './auth';
import type { PropsWithChildren } from 'react';
import { createContext,useContext,useState } from 'react'
type Authcontexttype={
    authtoken?:string |null;
    currentuser?:User|null;
    handlelogin:()=>Promise<void>;
    handlelogout:()=>Promise<void>;
}

const Authcontext=createContext<Authcontexttype | undefined>(undefined)

export default function Authprovider ({children}:PropsWithChildren)  {
 
  const [authtoken,setAuthtoken]=useState<string | null>();
  const [currentuser,setCurrentuser]=useState<User | null>();
  async function handlelogin(){
try{
    const response=await login();
    const {user,authtoken}=response[1];

    setAuthtoken(authtoken);
    setCurrentuser(user);
}catch{
    setAuthtoken(null);
    setCurrentuser(null);
}

  }


  async function handlelogout() {
    setAuthtoken(undefined);
    setCurrentuser(undefined);
    
  }
    return (
   
 <Authcontext.Provider value={{

    authtoken,
    currentuser,
    handlelogin,
    handlelogout
 }}>{children}</Authcontext.Provider>
  )
}

export function useAuth (){
    const context= useContext(Authcontext);

    if(context==undefined){
throw new Error("useAuth should be used only inside a AuthProvider")
    }
    
    return context;
}