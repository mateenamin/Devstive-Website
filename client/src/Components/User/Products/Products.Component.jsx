import Breadcrumb from "../Common/Bread_Crumb";
import React, { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// common-component
import Content_Section from "../Common/Contact_Section.component";

// api
import { Products_Get } from "../../../Api/User/Products.api";

// icons
import { MdChevronLeft } from "react-icons/md";

// const projects = [
//   {
//     id: 1,
//     title: "R&G Global",
//     date: "10 March 2024",
//     image:
//       "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dGVjaG5vbG9neXxlbnwwfHwwfHx8MA%3D%3D",
//   },
//   {
//     id: 2,
//     title: "Cappah",
//     date: "12 March 2024",
//     image:
//       "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dGVjaG5vbG9neXxlbnwwfHwwfHx8MA%3D%3D",
//   },
//   {
//     id: 3,
//     title: "Easy Clean Up",
//     date: "12 March 2024",
//     image:
//       "https://images.unsplash.com/photo-1648737966636-2fc3a5fffc8a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxzZWFyY2h8OHx8dGVjaG5vbG9neXxlbnwwfHwwfHx8MA%3D%3D",
//   },
//   {
//     id: 4,
//     title: "Dry Car Wash",
//     date: "15 March 2024",
//     image:
//       "https://plus.unsplash.com/premium_photo-1681426687411-21986b0626a8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8dGVjaG5vbG9neXxlbnwwfHwwfHx8MA%3D%3D",
//   },
//   {
//     id: 5,
//     title: "Green Way Product",
//     date: "18 March 2024",
//     image:
//       "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHRlY2hub2xvZ3l8ZW58MHx8MHx8fDA%3D",
//   },
//   {
//     id: 6,
//     title: "Cappah International",
//     date: "20 March 2024",
//     image:
//       "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fHRlY2hub2xvZ3l8ZW58MHx8MHx8fDA%3D",
//   },
//   {
//     id: 7,
//     title: "Dry Car Wash",
//     date: "20 March 2024",
//     image:
//       "https://plus.unsplash.com/premium_photo-1683121696175-d05600fefb85?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fHRlY2hub2xvZ3l8ZW58MHx8MHx8fDA%3D",
//   },
//   {
//     id: 6,
//     title: "Kaf Tech",
//     date: "20 March 2024",
//     image:
//       "https://images.unsplash.com/photo-1526666923127-b2970f64b422?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fHRlY2hub2xvZ3l8ZW58MHx8MHx8fDA%3D",
//   },
// ];

const ITEMS_PER_PAGE = 6;

const Products = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [products, setProducts] = useState([]);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const navigate = useNavigate();

  console.log(products);

  useEffect(() => {
    const Get_Products = async () => {
      const productsResponse = await Products_Get();
      setProducts(productsResponse);
      console.log("data : ", productsResponse);
    };

    Get_Products();
  }, []);

  const selectedProjects = products.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );
  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
  const nextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  const handleViewMore = (project) => {
    navigate("/product-details", { state: { project } });
  };

  return (
    <>
      <section>
        <Breadcrumb homeLink="/" homeText="Home" pageText="Products" />

        <section className="space-y-16 isolate_container">
          {/* Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
            {selectedProjects.map((project) => (
              <>
                <div
                  key={project._id}
                  className="flex flex-col relative space-y-8"
                >
                  <div className="bg-white shadow-lg rounded-lg overflow-hidden flex">
                    <img
                      src={project.image[0]}
                      alt={project.name}
                      className="w-full h-80 object-fit"
                    />
                    <div className="absolute h-80 inset-0 flex items-center rounded-lg justify-center opacity-0 transition-opacity duration-300 bg-black bg-opacity-40 hover:opacity-80">
                    <button
                      onClick={() => handleViewMore(project)}
                      className="px-4 py-2 text-white border rounded-full z-50 cursor-pointer"
                    >
                      View More
                    </button>
                    </div>
                  </div>
                  <div className="dualcomponent">
                    <h3 className="content text-black">{project.name}</h3>
                  </div>
                </div>
              </>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-end items-center gap-4 ">
            <button
              onClick={prevPage}
              disabled={currentPage === 1}
              className="p-2 bg-orange-200 rounded-sm"
            >
              <MdChevronLeft className="text-orangetext text-2xl" />
            </button>
            <span className="text-black font-semibold">
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={nextPage}
              disabled={currentPage === totalPages}
              className="p-2 bg-orange-200 rounded-sm"
            >
              <MdChevronLeft className="text-orangetext text-2xl rotate-180" />
            </button>
          </div>
        </section>

        <Content_Section />
      </section>
    </>
  );
};

export default Products;
