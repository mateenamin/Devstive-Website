import { MoveRight } from "lucide-react";
import {Link} from "react-router-dom"
const MetricCard = ({
  Cardcolor,
  Icon,
  title,
  link,
  value,
  pending,
  getintouch,
  enquire,
  subCategoryCount,
  completed,
  active,
  inactive,
  bgColor = "bg-primary",
  error,
  star,
}) => {
  return (
    <div
      className={`${Cardcolor} rounded-xl p-4 w-full max-w-xs md:max-w-sm lg:max-w-md shadow-lg minicontent `}
    >
      <div className="flex flex-col">
        <div className="flex items-center justify-between flex-row">
          <div>
            <h3 className="text-white minicontent">{title}</h3>
          </div>
          <div className={`bg-white rounded-full p-3.5`}>
           <Icon size={20} />
          </div>
        </div>

        <div className="flex justify-start">
                <p className="subheading3 font-semibold text-white">
                  {value ?? "null"}
                </p>
              </div>

        <Link to={link} className="flex justify-between pt-5 hover:cursor-pointer">
          <p className="text-white text-sm">View more details</p>
          <MoveRight className="mr-2" color={"white"} />
        </Link>

        {/* {error ? (
          <p className="text-red-500 minicontent">{error}</p>
        ) : (
          <>
            <div className="flex flex-col space-y-10">

              <div className="flex justify-start">
                <p className="subheading3 font-semibold text-white">
                  {value ?? "null"}
                </p>
              </div>
              <div className="flex justify-between w-full items-center">
                <div className="flex flex-col  gap-2">
                  {active !== undefined && (
                    <div className="flex items-center gap-2 text-primary microcontent">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      Active {active}
                    </div>
                  )}
                  {inactive !== undefined && (
                    <div className="flex items-center gap-2 text-white microcontent">
                      <div className="w-2 h-2 rounded-full bg-white" />
                      Inactive {inactive}
                    </div>
                  )}
                  {getintouch !== undefined && (
                    <div className="flex items-center gap-2 text-white microcontent">
                      <div className="w-2 h-2 rounded-full bg-white" />
                      Get in Touch {getintouch}
                    </div>
                  )}
                  {enquire !== undefined && (
                    <div className="flex items-center gap-2 text-white microcontent">
                      <div className="w-2 h-2 rounded-full bg-white" />
                      Enquire {enquire}
                    </div>
                  )}
                  {subCategoryCount !== undefined && (
                    <div className="flex items-center gap-2 text-white microcontent">
                      <div className="w-2 h-2 rounded-full bg-white" />
                      Sub Category {subCategoryCount}
                    </div>
                  )}

                  {completed !== undefined && (
                    <div className="flex items-center gap-2 text-white microcontent">
                      <div className="w-2 h-2 rounded-full bg-white" />
                      Completed {completed}
                    </div>
                  )}
                  {pending !== undefined && (
                    <div className="flex items-center gap-2 text-white microcontent">
                      <div className="w-2 h-2 rounded-full bg-white" />
                      Pending {pending}
                    </div>
                  )}
                </div>

              </div>
            </div>
          </>
        )} */}
      </div>
    </div>
  );
};
export default MetricCard;
