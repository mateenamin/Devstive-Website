import { CircleArrowRight } from "lucide-react";

const Services_Card = () => {
  const services = [
    {
        "title": "Custom Software Development",
        "description": "Tailored solutions to streamline workflows, boost efficiency, and scale seamlessly."
    },
    {
        "title": "Smart E-Commerce & Digital Presence",
        "description": "Engaging digital experiences that attract, convert, and drive business growth."
    },
    {
        "title": "Digital Transformation & Innovation",
        "description": "Modernizing businesses with cutting-edge tech to enhance agility and efficiency."
    },
    {
        "title": "Cloud-Based Business Solutions",
        "description": "Secure and scalable cloud services that improve collaboration and operations."
    }
];


  return (
    <section className="flex w-full bg-bluedark text-white justify-start text-left">
      <div className="grid grid-cols-1 md:grid-cols-4 w-full">
        {services.map((service, index) => (
          <div
            key={index}
            className="p-6 flex flex-col justify-between border-[0.2px] border-graytext space-y-34 transition-all duration-300 ease-in-out hover:border-t-primary hover:border-t-4 group"
          >
            <div className="flex flex-col justify-between space-y-6">
              <h3 className="subheading3">{service.title}</h3>
              {service.description && (
                <p className="minicontent text-gray-400 mt-2">{service.description}</p>
              )}
            </div>
            <div className="mt-4">
              <CircleArrowRight
                color="#fc894f"
                fill="#ffffff"
              
                strokeWidth={0.75}
                className="scale-150  group-hover:scale-[2] group-hover:fill-[#fc894f] group-hover:stroke-[#ffffff]"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services_Card;
