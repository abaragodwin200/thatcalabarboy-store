import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { Navigate } from "react-router-dom";
import { Spinner } from "react-bootstrap";
import { auth } from "../firebase/firebase";

const ADMIN_UID =
  "gfqIslwMJpTQ2Bk6bqFXLc50auO2";

function ProtectedRoute({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setChecking(false);
    });

    return () => unsubscribe();
  }, []);

  if (checking) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" />
        <p className="mt-2">Checking admin access...</p>
      </div>
    );
  }

  if (!user || user.uid !== ADMIN_UID) {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
}

export default ProtectedRoute;