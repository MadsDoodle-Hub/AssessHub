import { SignedIn, SignedOut, SignInButton, SignOutButton, UserButton } from '@clerk/clerk-react'
import React from 'react';
import toast from "react-hot-toast";
import axiosInstance from '../lib/axios';

function HomePage() {
  return (
    <div>
        <button className="btn btn-secondary" onClick={()=> toast.success("This is a success")}>Click Me</button>

        <SignedOut>
            <SignInButton mode='modal'>
                <button>Login</button>
            
            </SignInButton>
        </SignedOut>

        <SignedIn>
            <SignOutButton/>
        </SignedIn>

        <UserButton/>
    </div>
  )
}

export default HomePage