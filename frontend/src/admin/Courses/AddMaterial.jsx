import React, { useState, useEffect } from "react";
import Layout from "../Utils/Layout";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { server } from "../../main";
import "./addmaterial.css"; // Optional: create styles for this page

const AddMaterial = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const fetchCourses = async () => {
    try {
      const { data } = await axios.get(`${server}/api/course/all`);
      setCourses(data.courses || []);
    } catch (error) {
      toast.error("Failed to load courses");
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file || !selectedCourse) {
      toast.error("Please select a file and course.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("file", file);
    formData.append("courseId", selectedCourse);

    try {
      setLoading(true);
      const { data } = await axios.post(`${server}/api/material/upload`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          token: localStorage.getItem("token"),
        },
      });

      toast.success(data.message || "Material uploaded successfully");
      navigate("/admincourses"); // Redirect back after success
    } catch (error) {
      toast.error(error.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="add-material-page">
        <h2>Upload Study Material</h2>
        <form className="material-form" onSubmit={handleSubmit}>
          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Description (optional)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
          />

          <label>Select Course</label>
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            required
          >
            <option value="">-- Select Course --</option>
            {courses.map((course) => (
              <option value={course._id} key={course._id}>
                {course.title}
              </option>
            ))}
          </select>

          <label>Upload File (PDF, DOCX, ZIP, etc.)</label>
          <input
            type="file"
            accept=".pdf,.doc,.docx,.zip,.ppt,.pptx"
            onChange={(e) => setFile(e.target.files[0])}
            required
          />

          <button type="submit" className="common-btn" disabled={loading}>
            {loading ? "Uploading..." : "Upload Material"}
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default AddMaterial;
