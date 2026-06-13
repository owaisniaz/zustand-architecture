import type { StateCreator } from "zustand";
import type { Store } from "../types";
import type { UserSlice } from "./types";

export const createUserSlice: StateCreator<Store, [["zustand/immer", never]], [], UserSlice> = (set) => ({
    address: "",
    age: 0,
    fullname: "",
    username: "",
    setAddress(address: string) {
        set((state) => {
            state.address = address
        })
    },
    fetchUser:async ()=>{
        await new Promise((resolve)=>setTimeout(resolve,1000));
        set({
            address:"Chisti Nagar",
            fullname:"Md Owais",
            username:"Owais"
        })
    }
})
