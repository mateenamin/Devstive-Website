import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Card = ({card, isSingleService = false}) => {
  return <>
   <motion.div
              key={card.id}
              className={`h-92 bg-white relative shadow-[0_3px_10px_rgb(0,0,0,0.2)]  group rounded-sm transition-all duration-200 space-y-7 flex flex-col justify-center item-center isolate_bars border border-transparent ${card.borderColor}`}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
              data-aos="fade-up"
            >
              {/* {alert(card.circlebg)} */}
              <div
                className={`w-14 h-14 rounded-full ${card.className} flex items-center justify-center transition-all duration-300 group`}
              >
                <span
                  className={`text-white text-xl h-full w-full transition-transform duration-300 ease-in-out flex items-center justify-center rounded-full`}
                >
                  {card.icon ? (
                    <img
                      src={card.icon}
                      alt="icon"
                      className="w-8 h-8 object-contain"
                    />
                  ) : (
                    <FaArrowRightLong />
                  )}
                </span>
              </div>
              <div className="flex flex-col gap-2 capitalize">
                <h3 className="content cursor-pointer ">
                  {card.name}
                </h3>
                <div
                  // className={`h-1 w-16 ${card.className} rounded-full group-hover:bg-gradient-to-r group-hover:from-[#061B36] group-hover:to-[#FF7955]`}
                  className={`h-1 w-16 ${card.className} hover:bg-red-600 rounded-full cursor-pointer`}
                ></div>
              </div>
              <div className="flex flex-col gap-4 duration-40">
                <p className="microcontent text-gray-600  truncate-multiline text-start">
                  {card.description}
                </p>
                <div className="flex items-center gap-2 cursor-pointer w-full transition-all duration-100 ">
                  <Link to={isSingleService ? `/services/service-detail/${card._id}` :`services/sub-services/${card._id}`}
                    className={` font-thin ${card.arrow}  absolute opacity-0 group-hover:opacity-100 bottom-6 `}
                  >
                    Learn More
                  </Link>
                  <span
                    className={`${card.arrow}  absolute bottom-7 group-hover:left-38`}
                  >
                    <FaArrowRightLong size={20}/>
                  </span>
                </div>
              </div>
            </motion.div>
  </>
}

export default Card;