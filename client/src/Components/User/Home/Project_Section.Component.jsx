import { useEffect, useState, useRef } from "react"
import { useNavigate } from "react-router-dom"

// API
import { fetchProjects } from "../../../Api/User/Projects/Project.api"
import { Get_Category_Api } from "../../../Api/User/Category/Category.Api"

const Project_Section = () => {
  const [portfolioItems, setPortfolioItems] = useState([])
  const [filteredItems, setFilteredItems] = useState([]) // Store filtered data
  const [activeCategory, setActiveCategory] = useState("All") // Default category
  const [categories, setCategories] = useState(["All"])
  const [categoriesLoading, setCategoriesLoading] = useState(true)
  const [projectsLoading, setProjectsLoading] = useState(true)

  const containerRef = useRef(null)
  const navigate = useNavigate()
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  useEffect(() => {
    fetchProjectData()
    fetchCategoryData()
  }, [])

  // Fetch projects with session storage
  const fetchProjectData = async () => {
    // Check if we have projects in sessionStorage and if they're recent enough
    const cachedProjects = sessionStorage.getItem("cachedProjects")
    const cacheTimestamp = sessionStorage.getItem("projectsCacheTimestamp")
    const currentTime = new Date().getTime()

    // If we have cached data and it's less than 10 minutes old
    if (cachedProjects && cacheTimestamp && currentTime - Number.parseInt(cacheTimestamp) < 10 * 60 * 1000) {
      const projectsData = JSON.parse(cachedProjects)
      setPortfolioItems(projectsData)
      setFilteredItems(projectsData)
      setProjectsLoading(false)
      return
    }

    try {
      // Otherwise fetch fresh data
      const response = await fetchProjects()

      // Store in sessionStorage
      sessionStorage.setItem("cachedProjects", JSON.stringify(response))
      sessionStorage.setItem("projectsCacheTimestamp", currentTime.toString())

      setPortfolioItems(response)
      setFilteredItems(response) // Initially, show all items
    } catch (error) {
      console.error("Error fetching projects:", error)
    } finally {
      setProjectsLoading(false)
    }
  }

  // Fetch categories with session storage
  const fetchCategoryData = async () => {
    try {
      // Only include the specific categories we want
      const allowedCategories = ["Web Development", "Mobile App Development"]

      // Fetch categories from API
      const result = await Get_Category_Api();

      // Filter to only include our allowed categories
      const filteredCategories = result.data
        .filter((category) => allowedCategories.includes(category.name))
        .map((category) => category.name)

      // Always include "All" as the first category
      setCategories(["All", ...filteredCategories])
    } catch (error) {
      console.error("Error fetching categories:", error)
      // Fallback to our specific categories if API call fails
      setCategories(["All", "Web Development", "Mobile App Development"])
    } finally {
      setCategoriesLoading(false)
    }
  }

  // Filter Projects by Category
  const handleFilter = (category) => {
    setActiveCategory(category)
    if (category === "All") {
      setFilteredItems(portfolioItems)
    } else {
      const filtered = portfolioItems.filter((item) => item.category?.name === category)
      setFilteredItems(filtered)
    }
  }

  const handleMouseDown = (e) => {
    setIsDragging(true)
    setStartX(e.pageX - containerRef.current.offsetLeft)
    setScrollLeft(containerRef.current.scrollLeft)
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    e.preventDefault()
    const x = e.pageX - containerRef.current.offsetLeft
    const walk = (x - startX) * 2 // Adjust the scroll speed
    containerRef.current.scrollLeft = scrollLeft - walk
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  // Category button shimmer effect
  const ShimmerCategoryButton = () => <div className="px-8 py-2 rounded-xl bg-gray-200 animate-pulse w-32 h-10"></div>

  // Project item shimmer effect
  const ShimmerProjectItem = () => (
    <div className="w-[280px] md:w-[450px] lg:w-[600px]">
      <div className="bg-gray-200 h-64 rounded-lg animate-pulse"></div>
      <div className="w-full flex justify-between mt-2">
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded animate-pulse w-24"></div>
          <div className="h-6 bg-gray-200 rounded animate-pulse w-32"></div>
        </div>
        <div className="h-4 bg-gray-200 rounded animate-pulse w-10"></div>
      </div>
    </div>
  )

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = containerRef.current
        setShowLeftArrow(scrollLeft > 20)
        setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 20)
      }
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener("scroll", handleScroll)
      // Initial check
      handleScroll()
      return () => container.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <section className="isolate_container space-y-6">
      {/* Heading */}
      <div className="text-center space-y-6">
        <h2 className="heading font-bold text-primary">Our Projects</h2>
        <p className="minicontent">
          Explore our diverse portfolio to see how we have helped clients achieve their digital <br /> goals through
          innovative and effective solutions.
        </p>
      </div>

      {/* Filter Buttons with Scroll Indicators */}
      <div className="relative w-full">
        {/* Left scroll indicator */}
        <div
          className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-gradient-to-r from-white via-white to-transparent w-12 h-full flex items-center justify-start pointer-events-none transition-opacity duration-300 opacity-100`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-primary animate-pulse"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </div>

        {/* Categories container */}
        <div className="w-full overflow-x-auto hide-scrollbar" ref={containerRef}>
          <div className="flex w-max gap-4 px-12">
            {categoriesLoading
              ? Array(5)
                  .fill()
                  .map((_, index) => <ShimmerCategoryButton key={index} />)
              : categories.map((category) => (
                  <button
                    key={category}
                    className={`shrink-0 px-5 py-2 whitespace-nowrap rounded-xl border transition ${
                      activeCategory === category ? "border-orangetext text-black" : "border-transparent text-black"
                    }`}
                    onClick={() => handleFilter(category)}
                  >
                    {category}
                  </button>
                ))}
          </div>
        </div>

        {/* Right scroll indicator */}
        <div
          className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-gradient-to-l from-white via-white to-transparent w-12 h-full flex items-center justify-end pointer-events-none transition-opacity duration-300 opacity-100`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-primary animate-pulse"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      {/* Scroll hint message */}
      <div className="text-center text-xs text-gray-500 mt-2 md:hidden">Swipe left or right to see more categories</div>

      {/* Portfolio List with Click & Drag */}
      {filteredItems.length > 0 ? (
        <div
          className="relative grid grid-flow-col auto-cols-max gap-x-10 md:gap-x-14 overflow-x-auto"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseUp}
          onMouseUp={handleMouseUp}
        >
          {filteredItems.map((item) => (
            <div
              key={item._id}
              className="w-[280px] md:w-[450px] lg:w-[600px]"
              onClick={() => !isDragging && navigate(`/projects`)}
            >
              <img
                src={item.image[0] || "/placeholder.svg"}
                alt={item.name}
                className="object-cover shadow-lg rounded-lg"
              />
              <div className="w-full flex justify-between mt-2">
                <div>
                  <p className="content text-primary font-semibold">{item.client}</p>
                  <h3 className="subheading3 text-primary_black">{item.name}</h3>
                </div>
                <span className="text-graytext">{item.year}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center w-full">
          <img
            src="/Common/NoData.png"
            alt="No data available"
            className="w-full max-w-xs md:max-w-md lg:max-w-lg h-auto object-contain"
          />
        </div>
      )}
    </section>
  )
}

export default Project_Section
