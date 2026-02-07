export type User ={
    name:string
    role:string;
    email:string
}
const testuser:User={
    name:"Rakesh",
    role:"admin",
    email:"rakeshpaulraj2004@gmail.com"
}

export async function login(){
    await new Promise((resolve)=>setTimeout(resolve,1000))
    const authtoken=generatetoken()
    return [200,{authtoken,user:testuser}] as const
}

function generatetoken(){
    return Math.random().toString(36).substring(2);
}