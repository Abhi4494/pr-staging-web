import { useState, useEffect } from "react";
import axios from "axios";

// Custom hook for checking if the user is logged in
const useAuth = (): boolean => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  useEffect(() => {
    const checkUserLoggedIn = async () => {
      try {
        const response = await axios.get("/api/auth");
        if (response && response.data && response.data.isLoggedIn) {
          setIsLoggedIn(response.data.isLoggedIn);
        } else {
          setIsLoggedIn(false);
        }
      } catch (err) {
        console.error(err);
        setIsLoggedIn(false);
      }
    };

    checkUserLoggedIn();
  }, []);

  return isLoggedIn;
};

export default useAuth;
