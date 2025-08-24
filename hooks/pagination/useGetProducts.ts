import { useQuery } from "@tanstack/react-query";
import axios from "axios";

// import "axios" from
export const useGetProducts = ({
  limit,
  skip,
}: {
  limit: number;
  skip: number;
}) => {
  return useQuery({
    queryKey: ["products", limit, skip],
    queryFn: async () => {
      const products = await axios.get(
        `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
      );
      return products.data;
    },
  });
};
