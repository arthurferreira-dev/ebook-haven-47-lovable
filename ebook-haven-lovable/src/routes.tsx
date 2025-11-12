import { createBrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import { Whattsapp } from "./pages/Whattsapp.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/zap",
    element: <Whattsapp />,
  },
]);