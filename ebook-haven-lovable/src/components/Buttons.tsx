import type { Props } from "../utils/Props";
import { useNavigate } from "react-router-dom";

interface BtnNavBarProps extends Props {
    path: string;
}

export const BtnNavBar = ({ children, path }: BtnNavBarProps) => {
    const navigate = useNavigate();

    return <button className="font-medium hover:opacity-80 transition-opacity" onClick={() => navigate(path)}>{children}</button>
}