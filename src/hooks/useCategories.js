import { useEffect, useState } from "react";
import { fetchCategories } from "../api/trivia.js";

let request; 

export function useCategories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    request ??= fetchCategories().catch(() => []);
    request.then(setCategories); // if it failed, the menu just offers "Any category"
  }, []);

  return categories;
}