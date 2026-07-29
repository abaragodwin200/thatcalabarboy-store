import { Form, Button } from "react-bootstrap";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/phones?search=${search}`);
    }
  };

  return (
    <div className="container py-3">
      <Form onSubmit={handleSearch}
        className="d-flex">
        <Form.Control type="text"
          placeholder="Search items"
          value={search}
          onChange={(e) => setSearch(e.target.value)} />

      </Form>

    </div>
  )
}

export default SearchBar;