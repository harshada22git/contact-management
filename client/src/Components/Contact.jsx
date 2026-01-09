import React, { useState } from 'react';
import Users from './Users';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });

  const [formError, setFormError] = useState({});
  const [users, setUsers] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const formErrorHandling = (name, value) => {
    let error = "";

    if (name === "name" && !value.trim()) error = "Name is required";
    if (name === "email" && !value.trim()) error = "Email is required";
    if (name === "mobile" && !value.trim()) error = "Mobile number is required";

    setFormError(prev => ({ ...prev, [name]: error }));
  };

  const formHandleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    formErrorHandling(name, value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🔍 Duplicate email/mobile check
    const isDuplicate = users.some((user, index) => {
      if (editIndex !== null && index === editIndex) return false;
      return (
        user.email === formData.email ||
        user.mobile === formData.mobile
      );
    });

    if (isDuplicate) {
      toast.error("Email or Mobile already registered ❌");
      return;
    }

    if (editIndex !== null) {
      const updatedUsers = [...users];
      updatedUsers[editIndex] = formData;
      setUsers(updatedUsers);
      toast.success("User updated successfully ✅");
      setEditIndex(null);
    } else {
      setUsers(prev => [...prev, formData]);
      toast.success("User added successfully 🎉");
    }

    setFormData({ name: "", email: "", mobile: "", message: "" });
    setFormError({});
  };

  const handleDelete = (index) => {
    setUsers(users.filter((_, i) => i !== index));
    toast.error("User deleted ❌");
  };

  const handleEdit = (index) => {
    setFormData(users[index]);
    setEditIndex(index);
    toast.info("Edit mode enabled ✏️");
  };

  const isDisable =
    !formData.name ||
    !formData.email ||
    !formData.mobile ||
    Object.values(formError).some(error => error);

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={formHandleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={formHandleChange}
        />

        <input
          name="mobile"
          placeholder="Mobile"
          value={formData.mobile}
          onChange={formHandleChange}
        />

        <textarea
          name="message"
          placeholder="Message"
          value={formData.message}
          onChange={formHandleChange}
        />

        <button type="submit" disabled={isDisable}>
          {editIndex !== null ? "Update" : "Submit"}
        </button>
      </form>

      <Users users={users} onDelete={handleDelete} onEdit={handleEdit} />

      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
      />
    </div>
  );
};

export default Contact;
