import { useState, useEffect, useRef } from "react"
import { MdChevronLeft } from "react-icons/md"
import { useNavigate } from "react-router-dom"
import { fetchProjects } from "../../../Api/User/Projects/Project.api"
import { Get_Category_Api } from "../../../Api/User/Category/Category.Api"

const ITEMS_PER_PAGE = 6

const Projects_Cards = () => {
  const navigate = useNavigate()
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedCategory, setSelectedCategory] = useState("All")

  const [projects, setProjects] = useState([])
  const [categories, setCategories] = useState(["All"])
  const [loading, setLoading] = useState(true)
  const [categoriesLoading, setCategoriesLoading] = useState(true)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  const categoriesContainerRef = useRef(null)

  const getProjects = async () => {
    // Check if we have projects in sessionStorage and if they're recent enough
    const cachedProjects = sessionStorage.getItem("cachedProjects")
    const cacheTimestamp = sessionStorage.getItem("projectsCacheTimestamp")
    const currentTime = new Date().getTime()

    // If we have cached data and it's less than 10 minutes old
    if (cachedProjects && cacheTimestamp && currentTime - Number.parseInt(cacheTimestamp) < 10 * 60 * 1000) {
      setProjects(JSON.parse(cachedProjects))
      setLoading(false)
      return
    }

    // Otherwise fetch fresh data
    const result = await fetchProjects()

    // Store in sessionStorage
    sessionStorage.setItem("cachedProjects", JSON.stringify(result))
    sessionStorage.setItem("projectsCacheTimestamp", currentTime.toString())

    setProjects(result)
    setLoading(false)
  }

  const getCategories = async () => {
    try {
      // Only include the specific categories we want
      const allowedCategories = ["Web Development", "Mobile App Development"]

      // Fetch categories from API
      const result = await Get_Category_Api()

      // Filter to only include our allowed categories
      const filteredCategories = result.data
        .filter((category) => allowedCategories.includes(category.name))
        .map((category) => category.name)

      // Set categories state with "All" included as first option
      setCategories(["All", ...filteredCategories])
    } catch (error) {
      console.error("Error fetching categories:", error)
      // Fallback to our specific categories if API call fails
      setCategories(["All", "Web Development", "Mobile App Development"])
    } finally {
      setCategoriesLoading(false)
    }
  }

  useEffect(() => {
    getProjects()
    getCategories()
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (categoriesContainerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = categoriesContainerRef.current
        setShowLeftArrow(scrollLeft > 20)
        setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 20)
      }
    }

    const container = categoriesContainerRef.current
    if (container) {
      container.addEventListener("scroll", handleScroll)
      // Initial check
      handleScroll()
      return () => container.removeEventListener("scroll", handleScroll)
    }
  }, [categories])

  // Filter projects based on selected category
  const filteredProjects = loading
    ? []
    : selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category?.name === selectedCategory)

  // Pagination logic
  const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const selectedProjects = filteredProjects.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  // Category selection
  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    setCurrentPage(1) // Reset to first page when category changes
  }

  const handleViewMore = (project) => {
    navigate("/project-details", { state: { project } })
  }

  // Shimmer effect component
  const ShimmerCard = () => (
    <div className="flex flex-col relative space-y-8">
      <div className="bg-gray-200 shadow-lg rounded-lg overflow-hidden animate-pulse">
        <div className="w-full h-80"></div>
      </div>
      <div className="dualcomponent space-y-2">
        <div className="h-5 bg-gray-200 rounded animate-pulse w-1/2"></div>
        <div className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></div>
      </div>
    </div>
  )

  // Category button shimmer effect
  const ShimmerCategoryButton = () => <div className="px-8 py-2 rounded-xl bg-gray-200 animate-pulse w-32 h-10"></div>

  return (
    <section className="space-y-16 isolate_container">
      {/* Filter Buttons with Scroll Indicators */}
      <div className="relative w-full">
        {/* Left scroll indicator */}
        <div
          className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-gradient-to-r from-white via-white to-transparent w-12 h-full flex items-center justify-start pointer-events-none transition-opacity duration-300 opacity-100`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-orangetext animate-pulse"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </div>

        {/* Categories container */}
        <div ref={categoriesContainerRef} className="flex gap-2 overflow-auto scrollbar-hidden hide-scrollbar px-12">
          {categoriesLoading
            ? Array(3)
                .fill(0)
                .map((_, index) => <ShimmerCategoryButton key={`cat-shimmer-${index}`} />)
            : categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-8 py-2 rounded-xl cursor-pointer border text-bluedark whitespace-nowrap ${
                    selectedCategory === category ? "border-orangetext" : "border-transparent"
                  }`}
                >
                  {category}
                </button>
              ))}
        </div>

        {/* Right scroll indicator */}
        <div
          className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-gradient-to-l from-white via-white to-transparent w-12 h-full flex items-center justify-end pointer-events-none transition-opacity duration-300 opacity-100`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-orangetext animate-pulse"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      {/* Scroll hint for mobile */}
      <div className="text-center text-xs text-gray-500 -mt-12 mb-8 md:hidden">
        Swipe left or right to see more categories
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
        {loading ? (
          Array(6)
            .fill(0)
            .map((_, index) => <ShimmerCard key={`shimmer-${index}`} />)
        ) : selectedProjects.length > 0 ? (
          selectedProjects.reverse().map((project) => (
            <div key={project.id} className="flex flex-col relative space-y-8">
              <div className="bg-white shadow-lg rounded-lg overflow-hidden flex">
                <img
                  src={project.image[0] || "/placeholder.svg"}
                  alt={project.category?.name}
                  className="w-full h-80 object-fit"
                />
                <div className="absolute h-80 inset-0 flex items-center justify-center rounded-lg opacity-0 transition-opacity duration-300 bg-black bg-opacity-40 hover:opacity-80">
                  <button
                    onClick={() => handleViewMore(project)}
                    className="px-4 py-2 text-white border border-white rounded-full z-50 cursor-pointer"
                  >
                    View More
                  </button>
                </div>
              </div>
              <div className="dualcomponent">
                <h3 className="subheading3 font-semibold text-orangetext">{project.client}</h3>
                <p className="microcontent text-graytext mt-1">
                  {new Intl.DateTimeFormat("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  }).format(new Date(project.date))}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="flex justify-center items-center col-span-full">
            <img
              src="/Common/NoData.png"
              alt="No data available"
              className="w-full max-w-xs md:max-w-md lg:max-w-lg h-auto object-contain"
            />
          </div>
        )}
      </div>

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div className="flex justify-end items-center gap-4">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="p-2 bg-orange-200 rounded-sm cursor-pointer hover:bg-orange-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <MdChevronLeft className="text-orangetext text-2xl" />
          </button>
          <span className="text-black font-semibold">
            {currentPage} / {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="p-2 bg-orange-200 rounded-sm cursor-pointer hover:bg-orange-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <MdChevronLeft className="text-orangetext text-2xl rotate-180" />
          </button>
        </div>
      )}
    </section>
  )
}

export default Projects_Cards
