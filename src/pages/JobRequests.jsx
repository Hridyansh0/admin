import React, { useEffect, useState } from "react";
import axios from "axios";

const JobRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/job-requests"
      );

      setRequests(response.data.data || []);
    } catch (error) {
      console.error("Error fetching requests:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  if (loading) {
    return (
      <div className="p-10 text-center text-lg">
        Loading Requests...
      </div>
    );
  }

  return (
    // <div className="p-6">

    //   <h1 className="text-3xl font-bold mb-6">
    //     Job Requests
    //   </h1>

    //   <div className="overflow-x-auto bg-white rounded-lg shadow">

    //     <table className="w-full border-collapse">
    //       <thead>
    //         <tr className="bg-red-700 text-white">
    //           <th className="p-3 text-left">Name</th>
    //           <th className="p-3 text-left">Job Title</th>
    //           <th className="p-3 text-left">Email</th>
    //           <th className="p-3 text-left">Phone</th>
    //           <th className="p-3 text-left">Experience</th>
    //           <th className="p-3 text-left">Resume</th>
    //           <th className="p-3 text-left">Status</th>
    //         </tr>
    //       </thead>

    //       <tbody>
    //         {requests.length > 0 ? (
    //           requests.map((item) => (
    //             <tr
    //               key={item._id}
    //               className="border-b hover:bg-gray-50"
    //             >
    //               <td className="p-3">
    //                 {item.fullName}
    //               </td>

    //               <td className="p-3">
    //                 {item.jobTitle}
    //               </td>

    //               <td className="p-3">
    //                 {item.email}
    //               </td>

    //               <td className="p-3">
    //                 {item.phone}
    //               </td>

    //               <td className="p-3">
    //                 {item.experience}
    //               </td>

    //               <td className="p-3">
    //                 <a
    //                   href={item.resumeLink}
    //                   target="_blank"
    //                   rel="noreferrer"
    //                   className="text-blue-600 underline"
    //                 >
    //                   View Resume
    //                 </a>
    //               </td>

    //               <td className="p-3">
    //                 <span className="px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-700">
    //                   {item.status}
    //                 </span>
    //               </td>
    //             </tr>
    //           ))
    //         ) : (
    //           <tr>
    //             <td
    //               colSpan="7"
    //               className="text-center p-6"
    //             >
    //               No Requests Found
    //             </td>
    //           </tr>
    //         )}
    //       </tbody>
    //     </table>

    //   </div>
    // </div>

    <div className="p-6">
  <h1 className="text-3xl font-bold mb-6">
    Job Requests
  </h1>

  {requests.length > 0 ? (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {requests.map((item) => (
        <div
          key={item._id}
          className="bg-white rounded-xl shadow-md border p-6 hover:shadow-lg transition"
        >
          {/* Header */}
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                {item.fullName}
              </h2>

              <p className="text-red-600 font-medium">
                {item.jobTitle}
              </p>
            </div>

            <span className="px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-700">
              {item.status || "Pending"}
            </span>
          </div>

          {/* Details */}
          <div className="space-y-3">

            <div>
              <span className="font-semibold">
                Email:
              </span>{" "}
              {item.email}
            </div>

            <div>
              <span className="font-semibold">
                Phone:
              </span>{" "}
              {item.phone}
            </div>

            <div>
              <span className="font-semibold">
                Experience:
              </span>{" "}
              {item.experience}
            </div>

            <div>
              <span className="font-semibold">
                Resume:
              </span>{" "}
              <a
                href={item.resumeLink}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 underline"
              >
                View Resume
              </a>
            </div>

            <div>
              <span className="font-semibold block mb-1">
                Cover Letter:
              </span>

              <div className="bg-gray-50 p-3 rounded-lg text-gray-700">
                {item.coverLetter || "No Cover Letter"}
              </div>
            </div>

            <div>
              <span className="font-semibold">
                Applied On:
              </span>{" "}
              {new Date(
                item.createdAt
              ).toLocaleDateString()}
            </div>

          </div>

          {/* Actions */}
          <div className="mt-5 flex gap-3">
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
              Shortlist
            </button>

            <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  ) : (
    <div className="bg-white rounded-lg shadow p-8 text-center">
      No Requests Found
    </div>
  )}
</div>
  );
};

export default JobRequests;