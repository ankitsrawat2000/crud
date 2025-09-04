import { useParams, Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import Fci from "../sheets/Fci";
import Fcitable from "../sheets/Fcitable";
import Okss from "../sheets/Okss";

const sheetComponents: Record<string, React.ComponentType> = {
  "1": Fci,      
  "2": Fcitable, 
  "3": Okss,
};

interface JwtPayload {
  id: number;
  accessSheetIds: number[];
  iat: number;
  exp: number;
}

export default function SheetRouter() {
  const { sheetId } = useParams<{ sheetId: string }>();
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/signin" replace />;
  }

  let hasAccess = false;
  try {
    const payload = jwtDecode<JwtPayload>(token);

    if (sheetId && payload.accessSheetIds.includes(Number(sheetId))) {
      hasAccess = true;
    }
  } catch (e) {
    return <Navigate to="/signin" replace />;
  }

  if (!hasAccess) {
    return <Navigate to="/home" replace />;
  }

  const Component = sheetId ? sheetComponents[sheetId] : null;
  if (!Component) {
    return <div>404: Sheet not found</div>;
  }

  return <Component />;
}
