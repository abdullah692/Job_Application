import React, { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { ClipLoader } from "react-spinners";

import { RiProfileLine } from "react-icons/ri";
import {
  getJobSeekerResumes
  , getAppliedApplications
  , deleteJobSeekerByEmployer
  , deleteJobSeekerApplication,
  updateJobStatus
} from "../../slices/authSlice";


const MyApplications = () => {
  // const { user } = useContext(Context);
  const [applications, setApplications] = useState([]);
  const [selectedJob, setSelectedJob] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [updatingStatusId, setUpdatingStatusId] = useState(null);


  const { isAuthorized, user } = useSelector((state) => state.auth)
  const isEmployer = user?.role === "Employer";
  const isJobSeeker = user?.role === "Job Seeker";

  const navigateTo = useNavigate();

  const dispatch = useDispatch();


  const handleApplications = () => {
    try {
      dispatch(
        user?.role === "Job Seeker"
          ? getAppliedApplications()
          : getJobSeekerResumes()
      )
        .unwrap()
        .then((x) => {
          if (x.success === true) {
            console.log("Applications:", x);
            setApplications(x.applications);
            setIsLoading(false);
          }
        })
        .catch((error) => {
          if (!hasErrorToastShown) {
            toast.error(error);
            setIsLoading(false);
          }
        });
    } catch (error) {
      console.log("error", error);
      toast.error(error);
      setIsLoading(false);
    }
  };

  const handleStatus = (id, applicationStatus) => {
    debugger
    try {
      setUpdatingStatusId(id);
      dispatch(
        updateJobStatus({ id, applicationStatus })
      ).unwrap()
        .then((x) => {
          if (x.success === true) {
            setApplications((prev) =>
              prev.map((application) =>
                application._id === id
                  ? { ...application, applicationStatus: applicationStatus }
                  : application
              )
            );

            setUpdatingStatusId(null);

          }
        })
        .catch((error) => {
          toast.error(error);
          setUpdatingStatusId(null);
        });
    } catch (error) {
      console.log("error", error);
      toast.error(error);
      setUpdatingStatusId(null);
    }
  };




  const handleDeleteApplication = (id) => {
    try {
      dispatch(
        user?.role === "Job Seeker"
          ? deleteJobSeekerApplication(id)
          : deleteJobSeekerByEmployer(id)
      ).unwrap()
        .then((x) => {
          if (x.success === true) {
            toast.success(x.message);
            setApplications((prev) =>
              prev.filter((application) => application._id !== id)
            );
          }
        })
        .catch((error) => {
          toast.error(error);
        });
    } catch (error) {
      console.log("error", error);
      toast.error(error);
    }
  };

  useEffect(() => {
    debugger
    handleApplications()
  }, []);



  const uniqueJobs = [];

  applications.forEach((application) => {
    const job = application.jobId;

    if (
      job &&
      !uniqueJobs.some((item) => item._id == job._id)
    ) {
      uniqueJobs.push(job);
    }
  });

  console.log(uniqueJobs, "uniqueJobs");


  const filteredApplications =
    selectedJob === "all"
      ? applications
      : applications.filter(
        (application) => application.jobId?._id === selectedJob
      );

  const displayedApplications = isEmployer
    ? filteredApplications
    : applications;


  return (

    <section className="min-h-screen bg-gray-50 px-4 py-6 sm:px-5">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-5">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-indigo-600">
            EmployerHub / Applications
          </p>

          <h1 className="text-2xl font-bold text-gray-900">
            {isEmployer ? "Applications From Job Seekers" : "Applied Applications"}
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            {isEmployer
              ? "Review candidate information and explore their resumes."
              : "Track the jobs you have applied for and check your application status."}
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <ClipLoader color="#1D2084" size={60} />
          </div>
        ) : (
          <>
            {/* Application Count */}
            <div className="mb-4 flex items-center justify-between rounded-lg border border-gray-200 bg-white p-3 shadow-sm">
              <div>
                <p className="text-xs text-gray-500">
                  {isEmployer ? "Received Applications" : "Total Applied Applications"}
                </p>
                <p className="mt-1 text-xl font-bold text-gray-900">
                  {applications.length}
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-xl">
                📄
              </div>
            </div>

            {/* Employer Filter Only */}
            {isEmployer && (
              <div className="mb-4 flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-sm font-semibold text-gray-800">
                    Filter Applications
                  </h2>
                  <p className="text-xs text-gray-500">
                    Filter applicants by job position
                  </p>
                </div>

                <select
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-indigo-500 sm:w-64"
                  value={selectedJob}
                  onChange={(e) => setSelectedJob(e.target.value)}
                >
                  <option value="all">All Jobs</option>

                  {uniqueJobs.map((job) => (
                    <option key={job._id} value={job._id}>
                      {job.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Applications */}
            {displayedApplications.length === 0 ? (
              <div className="rounded-lg border border-dashed border-gray-300 bg-white px-4 py-10 text-center">
                <div className="mb-2 text-4xl">📭</div>
                <h2 className="text-lg font-semibold text-gray-800">
                  No Applications Found
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  {isEmployer
                    ? "There are no applications for your posted jobs yet."
                    : "You have not submitted any job applications yet."}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {displayedApplications.map((element) => (
                  <div
                    key={element._id}
                    className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
                  >

                    {isEmployer ? (
                      <>
                        {/* EMPLOYER CARD */}
                        {/* EMPLOYER CARD HEADER */}
                        <div className="flex flex-col gap-3 border-b border-gray-100 bg-gray-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">

                          {/* Applicant Details */}
                          <div>
                            <h2 className="text-base font-bold text-gray-900">
                              {element.name}
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                              Applied On {new Date(element.createdAt).toLocaleDateString("en-GB", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })}
                            </p>
                          </div>

                          {/* Status */}
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-gray-500">
                              Status:
                            </span>

                            <select
                              defaultValue={element.applicationStatus || "Pending"}
                              onChange={(e) => handleStatus(element._id, e.target.value)}
                              className={`rounded-lg border px-3 py-2 text-xs font-semibold outline-none transition  
                                ${element.applicationStatus === "Accepted"
                                  ? "border-green-200 bg-green-50 text-green-700"
                                  : element.applicationStatus === "Rejected"
                                    ? "border-red-200 bg-red-50 text-red-700"
                                    : element.applicationStatus === "Reviewed"
                                      ? "border-blue-200 bg-blue-50 text-blue-700"
                                      : "border-yellow-200 bg-yellow-50 text-yellow-700"
                                }`}
                            >
                              <option value="Pending">Pending</option>
                              <option value="Reviewed">Reviewed</option>
                              <option value="Accepted">Accepted</option>
                              <option value="Rejected">Rejected</option>
                            </select>

                            {updatingStatusId === element._id && (
                              <ClipLoader size={14} color="#1D2084" />
                            )}
                          </div>

                        </div>
                        <div className="grid gap-4 p-4 lg:grid-cols-3">
                          <div className="space-y-3 lg:col-span-2">
                            <h3 className="text-xs font-bold uppercase tracking-wide text-gray-500">
                              Applicant Information
                            </h3>

                            <div className="grid gap-3 sm:grid-cols-2">
                              <div>
                                <p className="text-xs text-gray-500">Email Address</p>
                                <p className="text-sm font-medium text-gray-800">
                                  {element.email || "N/A"}
                                </p>
                              </div>

                              <div>
                                <p className="text-xs text-gray-500">Phone Number</p>
                                <p className="text-sm font-medium text-gray-800">
                                  {element.phone || "N/A"}
                                </p>
                              </div>

                              <div>
                                <p className="text-xs text-gray-500">Address</p>
                                <p className="text-sm font-medium text-gray-800">
                                  {element.address || "N/A"}
                                </p>
                              </div>
                            </div>

                            <div className="rounded-lg bg-indigo-50 p-3">
                              <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
                                Applied Position
                              </p>
                              <p className="mt-1 text-sm font-semibold text-gray-900">
                                {element.jobId?.title}
                              </p>
                            </div>

                            <div>
                              <h3 className="mb-1 text-xs font-semibold text-gray-700">
                                Cover Letter
                              </h3>
                              <p className="rounded-lg border border-gray-100 bg-gray-50 p-3 text-sm leading-5 text-gray-600">
                                {element.coverLetter}
                              </p>
                            </div>
                          </div>

                          {/* Resume */}
                          <div className="flex flex-col rounded-lg border border-gray-200 p-3">
                            <h3 className="text-xs font-bold uppercase tracking-wide text-gray-500">
                              Resume
                            </h3>

                            <div className="my-3 flex flex-1 flex-col items-center justify-center rounded-lg bg-gray-50 p-4 text-center">
                              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-red-50 text-2xl">
                                📄
                              </div>

                              <p className="text-sm font-semibold text-gray-800">
                                {element.name?.split(" ")[0]}'s Resume
                              </p>

                              <p className="mt-1 text-xs text-gray-500">
                                PDF Document
                              </p>

                              <a
                                href={element.resume?.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
                              >
                                <span>View Resume</span>
                                <RiProfileLine />
                              </a>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleDeleteApplication(element._id)}
                              className="rounded-md border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                            >
                              Delete Application
                            </button>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* JOB SEEKER CARD */}
                        <div className="p-4">
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                              <h2 className="text-lg font-bold text-gray-900">
                                {element.jobId?.title}
                              </h2>

                              <p className="mt-1 text-sm font-medium text-indigo-700">
                                {element.jobId?.companyName}
                              </p>

                              <p className="mt-1 text-xs text-gray-500">
                                📍 {element.jobId?.location || "Location not specified"}
                              </p>
                            </div>

                            <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${element.applicationStatus === "Accepted"
                              ? "bg-green-100 text-green-700"
                              : element.applicationStatus === "Rejected"
                                ? "bg-red-100 text-red-700"
                                : element.applicationStatus === "Reviewed"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-yellow-100 text-yellow-700"
                              }`}>
                              {element.applicationStatus || "Pending"}
                            </span>
                          </div>

                          <div className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-3 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-xs text-gray-500">
                              Applied on: {new Date(element.createdAt).toLocaleDateString("en-GB", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })}
                            </p>

                            <button
                              type="button"
                              onClick={() => handleDeleteApplication(element._id)}
                              className="rounded-md border border-red-200 px-4 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                            >
                              Delete Application
                            </button>
                          </div>
                        </div>
                      </>
                    )}

                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>

  );

}


export default MyApplications;