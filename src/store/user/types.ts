export type UserState = {
    username: string;
    fullname: string;
    address: string;
    age: number;
}


export type UserActions = {
    setAddress: (address: string) => void;
    fetchUser:()=>Promise<void>
}

export type UserSlice = UserState & UserActions;