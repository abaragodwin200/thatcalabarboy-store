
import ProductCard from "../components/ProductCard";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Form } from "react-bootstrap";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";




function Gaming() {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All");
  const [sort, setSort] = useState(" ");

  const [gaming, setGaming] = useState([]);

  useEffect(() => {
    const fetchGaming = async () => {
      const querySnapshot = await getDocs(collection(db, "gaming"));

      const gamingData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setGaming(gamingData);
    };
    fetchGaming();
  }, []);

  const [searchParams] = useSearchParams();

  useEffect(() => {
    const query = searchParams.get("search");
    const selectedBrand = searchParams.get("brand")

    if (query) {
      setSearch(query);
    }

    if (selectedBrand) {
      setBrand(selectedBrand);
    }
  }, [searchParams]);

  const [currentPage, setCurrentPage] = useState(1);
  const gamingPerPage = 6;

  const totalPages = Math.ceil(gaming.length / gamingPerPage);



  return (
    <div className="container py-5">
      <h2 className="mb-4">GAMING</h2>

      <Form.Control type="text"
        placeholder="Search gaming item..."
        className="mb-4"
        value={search}
        onChange={(e) => setSearch(e.target.value)} />

      <Form.Select
        className="mb-4"
        value={brand}
        onChange={(e) => setBrand(e.target.value)} >

        <option value="All">All Brands</option>
        <option value="Razer">Razer</option>
        <option value="Nintendo">Nintendo</option>
        <option value="Sony">Sony</option>
        <option value="Microsoft">Microsoft</option>
      </Form.Select>

      <Form.Select className="mb-4"
        value={sort}
        onChange={(e) => setSort(e.target.value)} >
        <option value="">Sort by Price</option>
        <option value="low">Lowest to Highest</option>
        <option value="high">Highest to Lowest</option>
      </Form.Select>


      <div className="row">
        {gaming.filter((gaming) => {
          const matchesSearch = gaming.name
            .toLowerCase()
            .includes(search.toLowerCase());

          const matchesBrand =
            brand === "All" || gaming.brand === brand;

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
            (currentPage - 1) * gamingPerPage,
            currentPage * gamingPerPage
          )

          .map((game) => (
            <ProductCard
              key={game.id}
              product={game}
              category="gaming" />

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

export default Gaming;