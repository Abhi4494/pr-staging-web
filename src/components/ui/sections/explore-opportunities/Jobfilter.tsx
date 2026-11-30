import React, { Ref, useState } from "react";
import { ChevronDown, Globe, ArrowDown } from "lucide-react";
// import Link from "next/link";
// import JobCards from "./JobCards";
import { Job } from "@/app/(site)/(public)/explore-opportunities/page";
import SearchRoleModal from "../../common/popups/careers/FilterModal";
import { Option } from "@/types";
import { useSearch } from "../../common/new_context_providers/SearchContext";
import {
  useFetchExploreOpportunities,
  useFetchJobDepartments,
  useFetchJobLocations,
  useFetchJobRoles,
} from "@/hooks/career/useExploreOpportunities";
import JobCardsFromAPI from "./JobCardsFromAPI";
import CustomLoader from "../../common/loader/LoaderV5";
import Btn from "../../common/Btn";

type Props = {
  jobs?: Job[];
  ref: Ref<HTMLDivElement>;
};

const filters = [
  // { label: "Industry", icon: <Globe size={20} className="mr-2" /> },
  { label: "Department", icon: <Globe size={20} className="mr-2" /> },
  { label: "Roles", icon: null },
  { label: "Location", icon: null },
];


const Jobfilter = (props: Props) => {
  const [modal, setModal] = useState({ open: false, title: "" });
  const [modalQuery, setModalQuery] = useState("");
  const [selectedDepartment, setSelectDepartment] = useState<Option[]>([]);
  const [selectedRoles, setSelectRoles] = useState<Option[]>([]);
  const [selectedLocations, setSelectLocations] = useState<Option[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [menu, setMenu] = useState<Option[]>([]);
  
  const { searchTerm } = useSearch();
  
  const { data: apiJobsList } = useFetchExploreOpportunities({
    query: searchTerm,
    roleId: selectedRoles.map((role) => role.id).join(","),
    departmentId: selectedDepartment
    .map((department) => department.id)
    .join(","),
    locationId: selectedLocations.map((location) => location.id).join(","),
    setLoading,
  });
  
  const { data: apiRolesMenu } = useFetchJobRoles({
    query: modalQuery,
    setLoading,
  });
  
  const { data: apiLocationsMenu } = useFetchJobLocations({
    query: modalQuery,
    setLoading,
  });
  const { data: apiDepartmentsMenu } = useFetchJobDepartments({
    query: modalQuery,
    setLoading,
  });

  const openModal = (title: string) => {
    setModal({ open: true, title });
    if (title === "Roles") {
      // setMenu(roleMenu || []);
      setMenu(apiRolesMenu || []);
    }
    if (title === "Location") {
      // setMenu(locationsMenu || []);
      setMenu(apiLocationsMenu || []);
    }
    if (title === "Department") {
      setMenu(apiDepartmentsMenu || []);
    }
  };
  
  const closeModal = () => {
    setModal({ open: false, title: "" });
    setMenu([]);
  };
  
  const selected =
  modal.title === "Roles"
  ? selectedRoles
  : modal.title === "Location"
  ? selectedLocations
  : modal.title === "Department"
  ? selectedDepartment
  : [];
  
  // Handle selection of filters
  const handleSelect = (selected: Option[]) => {
    if (modal.title === "Roles") {
          setSelectRoles(selected);
        } else if (modal.title === "Location") {
      setSelectLocations(selected);
    } else if (modal.title === "Department") {
      setSelectDepartment(selected);
    }
  };
  
  return (
    <section className="main-job-portal">
      {/* =========Job Filter Section==========  */}
      <div className="job-filter z-10 shadow-[0_2px_8px_0_rgba(99,99,99,0.2)] bg-white rounded-lg pt-8 sticky top-0 pb-6">
        <div className="px-4 max-w-6xl mx-auto">
          <h3 className="text-xl md:text-2xl font-semibold text-purple-1 main-inter mb-3">
            Filter By
          </h3>
          <hr className="mb-4 border-gray-2" />
          <div className="w-full flex flex-wrap md:flex-nowrap gap-y-2 gap-x-2 md:gap-x-7 justify-between">
            {filters.map((filter) => (
              <Btn
              key={filter.label}
              type="button"
                onClick={() => openModal(filter.label)}
                pressScale={0.98}
                className="w-full md:w-auto flex items-center justify-start md:justify-center px-4 py-3 text-lg text-black font-medium bg-transparent hover:bg-gray-2 rounded transition border-none shadow-none"
                >
                {filter.icon}
                {filter.label}
                <ChevronDown size={20} className="ml-2 text-black-2" />
              </Btn>
            ))}
          </div>
        </div>
      </div>

      {/* =========Jobs Available Section==========  */}
      <div className="counter-jobs-strip  max-w-4xl mx-auto flex flex-col items-center justify-center my-5 gap-3">
        <span className="text-5xl md:text-8xl font-medium leading-none text-purple-1">
          {loading ? (
            <span className="inline-block w-20 h-14 md:w-32 md:h-24 rounded-md bg-gray-2 animate-pulse align-middle" />
          ) : (
            apiJobsList?.length ?? 0
          )}
        </span>

        <p className="text-lg md:text-xl font-normal text-black">
          Jobs Available
        </p>

        <div
          // href="#jobs"
          aria-label="Go to jobs"
          className="inline-flex items-center justify-center"
          >
          <ArrowDown
            className="w-8 h-8 text-purple-1 animate-bounce"
            strokeWidth={2}
            />
        </div>
      </div>

      {/* jobs section anchor */}
      <div
        ref={props.ref}
        className="jobs-section-card stn-pad-x md:py-[40px] py-[20px] bg-gray-1 scroll-mt-44"
        >
        {/* <JobCards jobs={FilteredJobs || []} /> */}
        {!loading ? (
          <JobCardsFromAPI jobs={apiJobsList} />
        ) : (
          <div className="flex justify-center items-center py-20">
            <CustomLoader />
          </div>
        )}
      </div>

      {/* Dummy Modal */}
      {/* <DummyModal open={modal.open} onClose={closeModal} title={modal.title} /> */}
      {modal.open && (
        <SearchRoleModal
        open={modal.open}
        filterLabel={modal.title}
        menu={menu}
        //   onClose={() => {}}
        setModalQuery={setModalQuery}
        onClose={closeModal}
        onOpen={() => openModal(modal.title)}
        searchPlaceholder={modal.title}
        selectedItems={selected}
        handleSelect={handleSelect}
        />
      )}
    </section>
  );
};



export default Jobfilter;

// const seenRoles = new Set<string>();
// const roleMenu = props.jobs?.reduce((acc: Option[], job) => {
  //   const role = job.title;
  //   if (!seenRoles.has(role)) {
    //     seenRoles.add(role);
//     acc.push({
//       id: Number(job.id),
//       label: role,
//       value: role,
//     });
//   }
//   return acc;
// }, []);

// const seenLocs = new Set<string>();
// const locationsMenu = props.jobs?.reduce((acc: Option[], job) => {
  //   const loc = job.locations[0];
  //   if (!seenLocs.has(loc)) {
    //     seenLocs.add(loc);
    //     acc.push({
      //       id: Number(job.id),
      //       label: loc,
      //       value: loc,
      //     });
      //   }
//   return acc;
// }, []);

// const FilteredJobs = props.jobs?.filter((job) => {
  //   const matchesRole =
  //     selectedRoles.length === 0 ||
  //     selectedRoles.some((role) => job.title === role.value);
  
  //   const matchesLocation =
  //     selectedLocations.length === 0 ||
  //     selectedLocations.some((location) =>
  //       job.locations.includes(location.value)
  //     );
  
  //   // const matchesDepartment =
  //   //   selectedItems.length === 0 ||
  //   //   selectedItems.some((item) => job.department === item.value);
  
  //   const lowerCaseSearchTerm = searchTerm.toLowerCase();
  //   const matchesSearch =
  //     !searchTerm ||
  //     job.title.toLowerCase().includes(lowerCaseSearchTerm) ||
  //     job.locations.some((location) =>
  //       location.toLowerCase().includes(lowerCaseSearchTerm)
  //     ) ||
  //     job.description.toLowerCase().includes(lowerCaseSearchTerm);
  //   //   ||
  //   // (job.department &&
  //   //   job.department.toLowerCase().includes(searchTerm.toLowerCase()));
  
//   return matchesRole && matchesLocation && matchesSearch;
// });

//     .filter((job) => {
//   props.jobs
//       const loc = job.locations[0];
//       if (seenLoc.has(loc)) return;
//       return true;
//     })
//     .map((job) => {
  //       const loc = job.locations[0];
  //       return {
    //         id: Number(job.id),
    //         label: loc,
    //         value: loc,
    //       };
    //     });
    
    //   map((job) => {
      //     return {
        //       id: Number(job.id),
        //       label: job.title,
        //       value: job.title,
        //     };
        //   });
        //       seenLoc.add(loc);

        // type DummyModalProps = {
        //   open: boolean;
        //   onClose: () => void;
        //   title: string;
        // };
        
        // const DummyModal = ({ open, onClose, title }: DummyModalProps) => {
        //   if (!open) return null;
        //   return (
        //     <div className="fixed inset-0 z-40 bg-black bg-opacity-40 flex items-center justify-center">
        //       <div className="bg-white rounded-xl shadow-lg w-full max-w-md mx-4 p-6 relative">
        //         <button
        //           onClick={onClose}
        //           className="absolute right-4 top-4 text-black-1 hover:text-black-2 text-xl font-bold"
        //         >
        //           ×
        //         </button>
        //         <h4 className="text-xl font-semibold mb-2">{title} Filter Modal</h4>
        //         <p className="mb-4">
        //           This is a dummy popup for the {title} filter. Add your filter content
        //           here.
        //         </p>
        //         <button
        //           onClick={onClose}
        //           className="bg-purple-1 text-white px-5 py-2 rounded hover:bg-purple-2"
        //         >
        //           Close
        //         </button>
        //       </div>
        //     </div>
        //   );
        // };
        