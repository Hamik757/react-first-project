import { useLocation } from "react-router-dom";

export default function Home() {
  const location = useLocation();
  console.log("Home → useLocation():", location);

  return <h1>Welcome to Home Page</h1>;
}