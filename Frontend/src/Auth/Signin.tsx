import { useState } from "react";

import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ErrorAlert } from "@/components/ui/ErrorAlert";

export function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignin = async () => {
    try {
      setError("");
      const res = await axios.post(`http://localhost:3005/signin`, {
        email,
        password,
      });

      const token = res.data.token;
      if (token) {
        localStorage.setItem("token", token);
        navigate("/home");
      } else {
        setError("Something went wrong, please try again.");
      }
    } catch (err) {
        if (axios.isAxiosError(err)) {
            setError(err.response?.data?.message || "Something went wrong");
          } else {
            setError("Unexpected error, please try again.");
          }        
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="flex flex-col gap-4 w-80">
        <Input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button onClick={handleSignin}>Sign In</Button>

        <ErrorAlert message={error} />
      </div>
    </div>
  );
}
