import { Navigate } from "react-router-dom";
import BookDetails from "../../page/BookDetails";

export default function PrivateRoute({ auth }: { auth: boolean }) {
  return auth === true ? <BookDetails /> : <Navigate to="/login" />;
}
