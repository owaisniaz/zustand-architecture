import type { StateCreator } from "zustand";
import type{ UserSlice } from "./types";

export const createUSerSlice:StateCreator<UserSlice,[],[],UserSlice> = (set)=>({
    address:"",
    age:0,
    fullname:"",
    username:"",
    setAddress(address:string) {
        set(()=>({}))
    },
})
