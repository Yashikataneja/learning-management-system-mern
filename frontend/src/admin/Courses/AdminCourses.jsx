import React, { useState } from "react";
import Layout from "../Utils/Layout";
import { useNavigate } from "react-router-dom";
import { CourseData } from "../../context/CourseContext";
import CourseCard from "../../components/coursecard/CourseCard";
import "./admincourses.css";
import toast from "react-hot-toast";
import axios from "axios";
import { server } from "../../main";

const categories = [
  "Web Development",
  "App Development",
  "Game Development",
  "Data Science",
  "Artificial Intelligence",
  "ReactJS Course",
  "Machine Learning",
  "Blockchain Course",
  "Cloud Computing",
  "Digital Marketing",
  "Cyber Security",
  "UI/UX Design",
  "Graphic Design",
  "SEO",
  "Content Writing",
  "Photography"

];

const AdminCourses = ({ user }) => {
  const navigate = useNavigate();

  if (user && user.role !== "admin") return navigate("/");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [createdBy, setCreatedBy] = useState("");
  const [duration, setDuration] = useState("");
  const [image, setImage] = useState("");
  const [imagePrev, setImagePrev] = useState("");
  const [btnLoading, setBtnLoading] = useState(false);

  const changeImageHandler = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onloadend = () => {
      setImagePrev(reader.result);
      setImage(file);
    };
  };

  const { courses, fetchCourses } = CourseData();

  const submitHandler = async (e) => {
    e.preventDefault();
    setBtnLoading(true);

    const myForm = new FormData();

    myForm.append("title", title);
    myForm.append("description", description);
    myForm.append("category", category);
    myForm.append("price", price);
    myForm.append("createdBy", createdBy);
    myForm.append("duration", duration);
    myForm.append("file", image);

    try {
      const { data } = await axios.post(`${server}/api/course/new`, myForm, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });

      toast.success(data.message);
      setBtnLoading(false);
      await fetchCourses();
      setImage("");
      setTitle("");
      setDescription("");
      setDuration("");
      setImagePrev("");
      setCreatedBy("");
      setPrice("");
      setCategory("");
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  return (
    <Layout>
      <div className="admin-courses">
        <div className="left">
          <h1>All Courses</h1>
          <div className="dashboard-content">
            {courses && courses.length > 0 ? (
              courses.map((e) => {
                return <CourseCard key={e._id} course={e} />;
              })
            ) : (
              <p>No Courses Yet</p>
            )}
          </div>
        </div>

        <div className="right">
          <div className="add-course">
            <div className="course-form">
              <h2>Add Course</h2>
              <form onSubmit={submitHandler}>
                <label htmlFor="text">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />

                <label htmlFor="text">Description</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />

                <label htmlFor="text">Price</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />

                <label htmlFor="text">createdBy</label>
                <input
                  type="text"
                  value={createdBy}
                  onChange={(e) => setCreatedBy(e.target.value)}
                  required
                />

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value={""}>Select Category</option>
                  {categories.map((e) => (
                    <option value={e} key={e}>
                      {e}
                    </option>
                  ))}
                </select>

                <label htmlFor="text">Duration</label>
                <input
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  required
                />

                <input type="file" required onChange={changeImageHandler} />
                {imagePrev && <img src={imagePrev} alt="" width={300} />}

                <button
                  type="submit"
                  disabled={btnLoading}
                  className="common-btn"
                >
                  {btnLoading ? "Please Wait..." : "Add"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminCourses;

// import React, { useState } from "react";
// import Layout from "../Utils/Layout";
// import { useNavigate } from "react-router-dom";
// import { CourseData } from "../../context/CourseContext";
// import CourseCard from "../../components/coursecard/CourseCard";
// import "./admincourses.css";
// import toast from "react-hot-toast";
// import axios from "axios";
// import { server } from "../../main";


// const categories = [
//   "Web Development",
//   "App Development",
//   "Game Development",
//   "Data Science",
//   "Artificial Intelligence",
//   "ReactJS Course",
//   "Machine Learning",
//   "Blockchain Course",
//   "Cloud Computing",
//   "Digital Marketing",
//   "Cyber Security",
//   "UI/UX Design",
//   "Graphic Design",
//   "SEO",
//   "Content Writing",
//   "Photography",
// ];

// const AdminCourses = ({ user }) => {
//   const navigate = useNavigate();

//   if (user && user.role !== "admin") return navigate("/");

//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [category, setCategory] = useState("");
//   const [price, setPrice] = useState("");
//   const [createdBy, setCreatedBy] = useState("");
//   const [duration, setDuration] = useState("");
//   const [image, setImage] = useState("");
//   const [imagePrev, setImagePrev] = useState("");
//   const [btnLoading, setBtnLoading] = useState(false);

//   const changeImageHandler = (e) => {
//     const file = e.target.files[0];
//     const reader = new FileReader();

//     reader.readAsDataURL(file);

//     reader.onloadend = () => {
//       setImagePrev(reader.result);
//       setImage(file);
//     };
//   };

//   const { courses, fetchCourses } = CourseData();

//   const submitHandler = async (e) => {
//     e.preventDefault();
//     setBtnLoading(true);

//     const myForm = new FormData();

//     myForm.append("title", title);
//     myForm.append("description", description);
//     myForm.append("category", category);
//     myForm.append("price", price);
//     myForm.append("createdBy", createdBy);
//     myForm.append("duration", duration);
//     myForm.append("file", image);

//     try {
//       const { data } = await axios.post(`${server}/api/course/new`, myForm, {
//         headers: {
//           token: localStorage.getItem("token"),
//         },
//       });

//       toast.success(data.message);
//       setBtnLoading(false);
//       await fetchCourses();
//       setImage("");
//       setTitle("");
//       setDescription("");
//       setDuration("");
//       setImagePrev("");
//       setCreatedBy("");
//       setPrice("");
//       setCategory("");
//     } catch (error) {
//       toast.error(error.response.data.message);
//     }
//   };

//   const handleAddMaterial = () => {
//     navigate("/add-material"); // You can change this route to your actual material upload page
//   };

//   return (
//     <Layout>
//       <div className="admin-courses">
//         <div className="left">
//           <h1>All Courses</h1>
//           <div className="dashboard-content">
//             {courses && courses.length > 0 ? (
//               courses.map((e) => {
//                 return <CourseCard key={e._id} course={e} />;
//               })
//             ) : (
//               <p>No Courses Yet</p>
//             )}
//           </div>
//         </div>

//         <div className="right">
//           <div className="add-course">
//             <div className="course-form">
//               <h2>Add Course</h2>
//               <form onSubmit={submitHandler}>
//                 <label htmlFor="text">Title</label>
//                 <input
//                   type="text"
//                   value={title}
//                   onChange={(e) => setTitle(e.target.value)}
//                   required
//                 />

//                 <label htmlFor="text">Description</label>
//                 <input
//                   type="text"
//                   value={description}
//                   onChange={(e) => setDescription(e.target.value)}
//                   required
//                 />

//                 <label htmlFor="text">Price</label>
//                 <input
//                   type="number"
//                   value={price}
//                   onChange={(e) => setPrice(e.target.value)}
//                   required
//                 />

//                 <label htmlFor="text">Created By</label>
//                 <input
//                   type="text"
//                   value={createdBy}
//                   onChange={(e) => setCreatedBy(e.target.value)}
//                   required
//                 />

//                 <select
//                   value={category}
//                   onChange={(e) => setCategory(e.target.value)}
//                   required
//                 >
//                   <option value="">Select Category</option>
//                   {categories.map((e) => (
//                     <option value={e} key={e}>
//                       {e}
//                     </option>
//                   ))}
//                 </select>

//                 <label htmlFor="text">Duration</label>
//                 <input
//                   type="number"
//                   value={duration}
//                   onChange={(e) => setDuration(e.target.value)}
//                   required
//                 />

//                 <input type="file" required onChange={changeImageHandler} />
//                 {imagePrev && <img src={imagePrev} alt="" width={300} />}

//                 <button
//                   type="submit"
//                   disabled={btnLoading}
//                   className="common-btn"
//                 >
//                   {btnLoading ? "Please Wait..." : "Add"}
//                 </button>
//               </form>

//               <hr style={{ margin: "20px 0" }} />

//               <button onClick={handleAddMaterial} className="common-btn">
//                 + Add Study Material (PDFs / Quizzes)
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default AdminCourses;


// import React, { useState } from "react";
// import Layout from "../Utils/Layout";
// import { useNavigate } from "react-router-dom";
// import { CourseData } from "../../context/CourseContext";
// import CourseCard from "../../components/coursecard/CourseCard";
// import "./admincourses.css";
// import toast from "react-hot-toast";
// import axios from "axios";
// import { server } from "../../main";

// const categories = [
//   "Web Development",
//   "App Development",
//   "Game Development",
//   "Data Science",
//   "Artificial Intelligence",
//   "ReactJS Course",
//   "Machine Learning",
//   "Blockchain Course",
//   "Cloud Computing",
//   "Digital Marketing",
//   "Cyber Security",
//   "UI/UX Design",
//   "Graphic Design",
//   "SEO",
//   "Content Writing",
//   "Photography",
// ];

// const AdminCourses = ({ user }) => {
//   const navigate = useNavigate();

//   // If user is not admin, redirect to home
//   if (user && user.role !== "admin") {
//     navigate("/");
//     return null; // stop rendering
//   }

//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [category, setCategory] = useState("");
//   const [price, setPrice] = useState("");
//   const [createdBy, setCreatedBy] = useState("");
//   const [duration, setDuration] = useState("");
//   const [image, setImage] = useState("");
//   const [imagePrev, setImagePrev] = useState("");
//   const [btnLoading, setBtnLoading] = useState(false);

//   const { courses, fetchCourses } = CourseData();

//   const changeImageHandler = (e) => {
//     const file = e.target.files[0];
//     const reader = new FileReader();

//     reader.readAsDataURL(file);
//     reader.onloadend = () => {
//       setImagePrev(reader.result);
//       setImage(file);
//     };
//   };

//   const submitHandler = async (e) => {
//     e.preventDefault();
//     setBtnLoading(true);

//     const myForm = new FormData();
//     myForm.append("title", title);
//     myForm.append("description", description);
//     myForm.append("category", category);
//     myForm.append("price", price);
//     myForm.append("createdBy", createdBy);
//     myForm.append("duration", duration);
//     myForm.append("file", image);

//     try {
//       const { data } = await axios.post(`${server}/api/course/new`, myForm, {
//         headers: {
//           token: localStorage.getItem("token"),
//         },
//       });

//       toast.success(data.message);
//       setBtnLoading(false);
//       await fetchCourses();

//       // Reset form
//       setTitle("");
//       setDescription("");
//       setPrice("");
//       setCreatedBy("");
//       setCategory("");
//       setDuration("");
//       setImage("");
//       setImagePrev("");
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Something went wrong!");
//       setBtnLoading(false);
//     }
//   };

//   const handleAddMaterial = () => {
//     navigate("/add-material");
//   };

//   return (
//     <Layout>
//       <div className="admin-courses">
//         {/* Left side: list of courses */}
//         <div className="left">
//           <h1>All Courses</h1>
//           <div className="dashboard-content">
//             {courses && courses.length > 0 ? (
//               courses.map((course) => (
//                 <CourseCard key={course._id} course={course} />
//               ))
//             ) : (
//               <p>No Courses Yet</p>
//             )}
//           </div>
//         </div>

//         {/* Right side: Add course form */}
//         <div className="right">
//           <div className="add-course">
//             <div className="course-form">
//               <h2>Add Course</h2>
//               <form onSubmit={submitHandler}>
//                 <label>Title</label>
//                 <input
//                   type="text"
//                   value={title}
//                   onChange={(e) => setTitle(e.target.value)}
//                   required
//                 />

//                 <label>Description</label>
//                 <input
//                   type="text"
//                   value={description}
//                   onChange={(e) => setDescription(e.target.value)}
//                   required
//                 />

//                 <label>Price (₹)</label>
//                 <input
//                   type="number"
//                   value={price}
//                   onChange={(e) => setPrice(e.target.value)}
//                   required
//                 />

//                 <label>Created By</label>
//                 <input
//                   type="text"
//                   value={createdBy}
//                   onChange={(e) => setCreatedBy(e.target.value)}
//                   required
//                 />

//                 <label>Category</label>
//                 <select
//                   value={category}
//                   onChange={(e) => setCategory(e.target.value)}
//                   required
//                 >
//                   <option value="">Select Category</option>
//                   {categories.map((cat) => (
//                     <option value={cat} key={cat}>
//                       {cat}
//                     </option>
//                   ))}
//                 </select>

//                 <label>Duration (in hours)</label>
//                 <input
//                   type="number"
//                   value={duration}
//                   onChange={(e) => setDuration(e.target.value)}
//                   required
//                 />

//                 <label>Upload Thumbnail</label>
//                 <input type="file" accept="image/*" onChange={changeImageHandler} required />
//                 {imagePrev && <img src={imagePrev} alt="Preview" width={300} style={{ marginTop: "10px" }} />}

//                 <button type="submit" className="common-btn" disabled={btnLoading}>
//                   {btnLoading ? "Please wait..." : "Add Course"}
//                 </button>
//               </form>

//               <button onClick={handleAddMaterial} className="common-btn" style={{ marginTop: "20px" }}>
//                 Add Course Material
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default AdminCourses;

