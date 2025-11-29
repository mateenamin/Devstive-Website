import { useState, useEffect } from "react";

import { Link } from "react-router-dom";

import { useParams } from "react-router-dom";

//Api 
import { Get_Career_By_Id } from "../../../Api/User/Career/Career.Api";

const Job_Details = () => {

  
  const { id } = useParams(); 

  const [jobDetail, setJobDetail] = useState({})

  const [jobRole, setJobRole] = useState([])

  const [jobRequirement, setJobRequirement] = useState([])

  const [loading, setLoading] = useState(true)

  useEffect(() => {
      async function fetch_Career_By_Id() {
        let data = await Get_Career_By_Id(`${id}`);
        setJobDetail(data.data) 
        setJobRole(data.data.jobRole)
        setJobRequirement(data.data.requirements)
        setLoading(false)
      }
  
      fetch_Career_By_Id();
    }, [id]);

 
  return (
    <>
      <section className="mt-24 lg:mt-12 isolate_container flex flex-col gap-y-6 lg:gap-y-10">
        <div className="flex flex-col gap-y-2 lg:gap-y-6">
          <h2 className="heading font-semibold">
            <span className="text-primary">Lahore</span> Job Openings
          </h2>
          <p className="content">{jobDetail.title}</p>
          <p className="text-sm">Lahore, Punjab, Pakistan - Full Time</p>
        </div>

        <div className="flex flex-col gap-y-2 lg:gap-y-6">
          <h3 className="subheading3 font-semibold text-primary">
            Company Overview
          </h3>
          <p className="content">
          {jobDetail.companyOverview}
          </p>
        </div>

        <div className="flex flex-col gap-y-2 lg:gap-y-6">
          <h3 className="subheading3 font-semibold text-primary">Job Role</h3>
          {jobRole.map((job) => {
              return (
                <ul className="list-disc list-inside">
                  <li className="py-1 lg:py-2">{job}</li>
                </ul>
              );
            })}
        </div>

        <div className="flex flex-col gap-y-2 lg:gap-y-6">
          <h3 className="flex flex-col gap-y-2 lg:gap-y-6">Requirements</h3>
          {jobRequirement.map((job) => {
              return (
                <ul className="list-disc list-inside">
                  <li className="py-1 lg:py-2">{job}</li>
                </ul>
              );
            })}
        </div>

        <div className="flex justify-center">
          <Link to={`/career/form/${jobDetail._id}`} className="w-1/2 sm:w-1/3 lg:w-[15%] text-center rounded-4xl mx-auto bg-primary text-white py-3">
            Apply Now
          </Link>
        </div>
      </section>
    </>
  );
};

export default Job_Details;
