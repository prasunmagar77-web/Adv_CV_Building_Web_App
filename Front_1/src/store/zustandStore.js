import { create } from 'zustand'
import { devtools, persist } from "zustand/middleware";


const useAuthstore = create(devtools(persist((set) => ({
  user: null,
  isAuth: false,
  loginUser: ({user}) => set( ({ user, isAuth: true })),
  registerUser: ({user}) => set( ({ user, isAuth: true })),
}),
{
    name:"zustand: auth-store",
}
)))

export default useAuthstore;