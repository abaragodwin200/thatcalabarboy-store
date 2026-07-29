
import ProductCard from "../components/ProductCard";
import accessories from "../data/accessories";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Form } from "react-bootstrap";



function Accessories() {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All");
  const [sort, setSort] = useState(" ");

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
  const accessoriesPerPage = 6;

  const totalPages = Math.ceil(accessories.length / accessoriesPerPage);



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
            brand === "All" || phone.brand === brand;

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

          .map((phone) => (
            <ProductCard
              key={phone.id}
              product={phone}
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