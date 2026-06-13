import { UserIcon } from "lucide-react";
import { useShallow } from "zustand/shallow";
import { useStore } from "../../store/store";
import { Input } from "../ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Label } from "../ui/label";
import { useEffect } from "react";

const User = () => {
  const { address, setAddress, fullname, username,fetchUser } = useStore(
    useShallow((state) => ({
      address: state.address,
      setAddress: state.setAddress,
      fullname: state.fullname,
      username: state.username,
      fetchUser:state.fetchUser
    })),
  );
  useEffect(()=>{
    const fetchData= async()=>{
        await fetchUser()
    }

    fetchData()
  },[])
  return (
    <Popover>
      <PopoverTrigger>
        <UserIcon color="white" />
      </PopoverTrigger>
      <PopoverContent className="overflow-y-scroll space-y-2 w-96 dark">
        <div className="flex items-center gap-2">
          <p>{fullname}</p>
          <p className="text-sm">{username}</p>
        </div>
        <Label htmlFor="address">Your Address:</Label>
        <Input
          id="address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </PopoverContent>
    </Popover>
  );
};

export default User;
