import { Container, Row, Form, Pagination } from "react-bootstrap";
import ProductCard from "../components/ProductCard";
import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";


function Laptops() {

  const [laptops, setLaptops] = useState([]);

  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All");
  const [sort, setSort] = useState("");
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    const fetchLaptops = async () => {
      const querySnapshot = await getDocs(collection(db, "laptops"));

      const laptopsData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setLaptops(laptopsData);
    };
    fetchLaptops();
  }, []);

  let filteredLaptops = laptops.filter((laptop) => {
    const matchesSearch = laptop.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesBrand =
      brand === "All" || laptop.brand === brand;

    return matchesSearch && matchesBrand;
  });

  if (sort === "low-high") {
    filteredLaptops.sort((a, b) => a.price - b.price);
  }

  if (sort === "high-low") {
    filteredLaptops.sort((a, b) => b.price - a.price)
  }

  const productsPerPage = 6;

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

  const currentProducts = filteredLaptops.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  const totalPages = Math.ceil(filteredLaptops.length / productsPerPage);

  return (
    <Container fluid className="py-5">
      <h2 className="text-center mb-4">Laptops</h2>

      <Row className="mb-4">
        <div className="col-md-4 mb-3">
          <Form.Control
            type="text"
            placeholder="Search laptops..."
            value={search}
            onChange={(e) => setSearch(e.target.value)} />
        </div>

        <div className="col-md-4 mb-3">
          <Form.Select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}>
            <option value="All">All Brands</option>
            <option value="APPLE">APPLE</option>
            <option value="DELL">DELL</option>
            <option value="HP">HP</option>
          </Form.Select>
        </div>

        <div className="col-md-4 mb-3">
          <Form.Select
            value={sort}
            onChange={(e) => setSort(e.target.value)}>
            <option value="">Sort By</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </Form.Select>
        </div>
      </Row>

      <Row>
        {currentProducts.map((laptop) => (
          <ProductCard
            key={laptop.id}
            product={laptop}
            category="laptops" />
        ))}
      </Row>

      {totalPages > 1 && (
        <Pagination className="justify-content-center mt-4">
          <Pagination.Prev
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)} />

          {[...Array(totalPages)].map((_, index) => (
            <Pagination.Item
              key={index + 1}
              active={currentPage === index + 1}
              onClick={() => setCurrentPage(index + 1)}>
              {index + 1}
            </Pagination.Item>
          ))}
          <Pagination.Next
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)} />
        </Pagination>
      )}
    </Container>
  );
}

export default Laptops;