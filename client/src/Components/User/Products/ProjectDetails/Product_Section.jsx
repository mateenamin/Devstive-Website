import { useEffect, useState, useRef } from "react"
import { useNavigate } from "react-router-dom"

// API
import {Products_Get} from "../../../../Api/User/Products.api"

const Product_Section = () => {
  const [portfolioItems, setPortfolioItems] = useState([])
  const [productsLoading, setProductsLoading] = useState(true)

  const containerRef = useRef(null)
  const navigate = useNavigate()
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  useEffect(() => {
    fetchProductData()
  }, [])

  // Fetch products with session storage
  const fetchProductData = async () => {
    // Check if we have products in sessionStorage and if they're recent enough
    const cachedProducts = sessionStorage.getItem("cachedProducts")
    const cacheTimestamp = sessionStorage.getItem("productsCacheTimestamp")
    const currentTime = new Date().getTime()

    // If we have cached data and it's less than 10 minutes old
    if (cachedProducts && cacheTimestamp && currentTime - Number.parseInt(cacheTimestamp) < 10 * 60 * 1000) {
      const productsData = JSON.parse(cachedProducts)
      setPortfolioItems(productsData)
      setProductsLoading(false)
      return
    }

    try {
      // Otherwise fetch fresh data
      const response = await Products_Get()

      // Store in sessionStorage
      sessionStorage.setItem("cachedProducts", JSON.stringify(response))
      sessionStorage.setItem("productsCacheTimestamp", currentTime.toString())

      setPortfolioItems(response)
    } catch (error) {
      console.error("Error fetching products:", error)
    } finally {
      setProductsLoading(false)
    }
  }

  // Product item shimmer effect
  const ShimmerProductItem = () => (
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
        <h2 className="heading font-bold text-primary">Our Products</h2>
        <p className="minicontent">
          Explore our diverse portfolio to see how we have helped clients achieve their digital <br /> goals through
          innovative and effective solutions.
        </p>
      </div>

      {/* Portfolio List with Click & Drag */}
      {portfolioItems.length > 0 ? (
        <div
          className="relative grid grid-flow-col auto-cols-max gap-x-10 md:gap-x-14 overflow-x-auto"
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseUp}
          onMouseUp={handleMouseUp}
        >
          {portfolioItems.map((item) => (
            <div
              key={item._id}
              className="w-[280px] md:w-[450px] lg:w-[600px]"
              onClick={() => !isDragging && navigate(`/products`)}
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

export default Product_Section