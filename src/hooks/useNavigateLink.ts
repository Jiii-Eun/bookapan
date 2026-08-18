import { useNavigate } from "react-router-dom";

export function useNavigateLink(link: string) {
  const navigate = useNavigate();

  return () => navigate(link);
}
