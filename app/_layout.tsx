import { Stack } from "expo-router";
import { useState } from "react";
import { UserDetailContext } from "../context/UserDetailContext";
export default function RootLayout() {

  const [userDetail, setUserDetail] = useState();
  return (
    <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>


      <Stack screenOptions={{
        headerShown: false
      }}>

      </Stack>
    </UserDetailContext.Provider>
  )








}