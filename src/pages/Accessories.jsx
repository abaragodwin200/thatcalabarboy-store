import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Form } from "react-bootstrap";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";
import ProductCard from "../components/ProductCard";




function Accessories() {

  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All");
  const [sort, setSort] = useState(" ");

  const [accessories, setAccessories] = useState([]);

  const [searchParams] = useSearchParams();

  useEffect(() => {
    const fetchAccessories = async () => {
      const querySnapshot = await getDocs(collection(db, "accessories"));

      const accessoriesData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setAccessories(accessoriesData);
    };
    fetchAccessories();
  }, []);


  const [currentPage, setCurrentPage] = useState(1);
  const accessoriesPerPage = 6;

  const filteredAccessories = accessories.filter((accessory) => {
    const matchesSearch = accessory.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesBrand =
      brand === "All" || accessory.brand === brand;

    return matchesSearch && matchesBrand;
  });

  const totalPages = Math.ceil(
    filteredAccessories.length / accessoriesPerPage
  );



  return (
    <div className="container py-5">
      <h2 className="mb-4">ACCESSORIES</h2>

      <Form.Control type="text"
        placeholder="Search phones..."
        className="mb-4"
        value={search}
        onChange={(e) => setSearch(e.target.value)} />

      <Form.Select
        className="mb-4"
        value={brand}
        onChange={(e) => setBrand(e.target.value)} >

        <option value="All">All Brands</option>
        <option value="Apple">Apple</option>
        <option value="Baesus">Baesus</option>
      </Form.Select>

      <Form.Select className="mb-4"
        value={sort}
        onChange={(e) => setSort(e.target.value)} >
        <option value="">Sort by Price</option>
        <option value="low">Lowest to Highest</option>
        <option value="high">Highest to Lowest</option>
      </Form.Select>


      <div className="row">
        {accessories.filter((accessories) => {
          const matchesSearch = accessories.name
            .toLowerCase()
            .includes(search.toLowerCase());

          const matchesBrand =
            brand === "All" || accessories.brand === brand;

          return matchesSearch && matchesBrand;
        })

          .sort((a, b) => {
            const priceA = a.prices
              ? Object.values(a.prices)[0]
              : a.price;

            const priceB = b.prices
              ? Object.values(b.prices)[0]
              : b.price;

            if (sort === "low") {
              return priceA - priceB;
            }
            if (sort === "high") {
              return priceB - priceA
            }
            return 0;
          })

          .slice(
            (currentPage - 1) * accessoriesPerPage,
            currentPage * accessoriesPerPage
          )

          .map((accessory) => (
            <ProductCard
              key={accessory.id}
              product={accessory}
              category="accessories" />

          ))
        }

      </div>

      <div className="d-flex justify-content-center gap-2 mt-4">

        <button className="btn btn-outline-dark"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </button>

        {[...Array(totalPages)].map((_, index) => (
          <button key={index}
            className={`btn ${currentPage === index + 1
              ? "btn-dark"
              : "btn-outline-dark"
              }`}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </button>
        ))}

        <button className="btn btn-outline-dark"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}>

          Next
        </button>

      </div>

    </div>
  );
}

export default Accessories;