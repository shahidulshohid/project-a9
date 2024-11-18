import { useLoaderData } from "react-router-dom";
import SingleBrand from "../SingleBrand/SingleBrand";

const BrandsPage = () => {
  const data = useLoaderData();
  return (
    <div className="mt-12">
      <h1 className="text-4xl text-center font-bold">Our Brand</h1>
      <div>
        {data.map((single) => (
          <SingleBrand key={single.id} single={single}></SingleBrand>
        ))}
      </div>
    </div>
  );
};

export default BrandsPage;
