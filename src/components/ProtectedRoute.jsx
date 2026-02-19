import { Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import { useEffect, useState } from "react";

const ProtectedRoute = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) return <h3>Loading...</h3>;

  // 🚫 Not logged in
  if (!user) return <Navigate to="/login" />;

  // 🚫 Email not verified
  if (user.email && !user.emailVerified) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;
