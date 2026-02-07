import React, { type PropsWithChildren } from 'react'
import type { User } from '../auth/auth'
import { useAuth } from '../auth/Authprovider';
type Protectedpagetype= PropsWithChildren &{
    allowedroles?:User['role'][];
}
const Protectedpage = ({allowedroles,children}:Protectedpagetype) => {
    const {currentuser }=useAuth();

    if(currentuser===undefined){
        return <div>
            {children}
        </div>
    }
    if(currentuser === null || (allowedroles && currentuser.role && !allowedroles.includes(currentuser.role))){
        return <span>permission denied</span>
    }
  return (
   <>
   {children}
   </>
  )
}

export default Protectedpage