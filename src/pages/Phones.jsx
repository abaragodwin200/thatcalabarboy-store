
import ProductCard from "../components/ProductCard";
import { db, storage } from "../firebase/firebase";
import { collection, getDocs } from "firebase/firestore";
import { ref, getDownloadURL } from "firebase/storage";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Form } from "react-bootstrap";



function Phones() {

  const phoneImageFiles = {
    1: "new16pm.jpeg",
    2: "new17pm.jpeg",
    3: "new17.jpeg",
    4: "new16.jpeg",
    5: "newair.jpeg",
    6: "new15.jpeg",
    7: "uk17.jpeg",
    8: "newsamsung.jpeg",
    9: "uks25.jpeg",
    10: "googlepixnew1.jpeg",
    11: "newpix1.jpeg",
    12: "newpix2.jpeg",
    13: "ukgpix.jpeg"
  };

  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All");
  const [sort, setSort] = useState(" ");

  const [firebasePhones, setFirebasePhones] = useState([]);

  useEffect(() => {
    const fetchPhones = async () => {
      const querySnapshot = await getDocs(collection(db, "products"));

      const products = await Promise.all(
        querySnapshot.docs.map(async (doc) => {
          const product = {
            id: doc.id,
            ...doc.data(),
          };

          const imageFile = phoneImageFiles[product.id];

          if (imageFile) {
            const imageRef = ref(
              storage,
              `products/phones/${imageFile}`
            );

            product.image = await getDownloadURL(imageRef);
          }

          return product;
        })
      );

      setFirebasePhones(products);
    };
    fetchPhones();
  }, []);
  console.log(firebasePhones);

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
  const phonesPerPage = 6;

  const totalPages = Math.ceil(firebasePhones.length / phonesPerPage);



  return (
    <div className="container py-5">
      <h2 className="mb-4">PHONES</h2>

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
      </Form.Select>

      <Form.Select className="mb-4"
        value={sort}
        onChange={(e) => setSort(e.target.value)} >
        <option value="">Sort by Price</option>
        <option value="low">Lowest to Highest</option>
        <option value="high">Highest to Lowest</option>
      </Form.Select>


      <div className="row">
        {firebasePhones.filter((phone) => {
          const matchesSearch = phone.name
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
            (currentPage - 1) * phonesPerPage,
            currentPage * phonesPerPage
          )

          .map((phone) => (
            <ProductCard
              key={phone.id}
              product={phone}
              category="phones" />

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

export default Phones;