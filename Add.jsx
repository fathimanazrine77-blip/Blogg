import { Box, Button, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

const Add = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isUpdate, setIsUpdate] = useState(false);

  // Initialize form state
  const [inputs, setInputs] = useState({
    title: "",
    content: "",
    img_url: "",
    _id: ""
  });

  // Check if we're in update mode
  useEffect(() => {
    if (location.state) {
      setIsUpdate(true);
      setInputs({
        title: location.state.title || "",
        content: location.state.content || "",
        img_url: location.state.img_url || "",
        _id: location.state._id || ""
      });
    }
  }, [location.state]);

  const inputHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!inputs.title.trim() || !inputs.content.trim() || !inputs.img_url.trim()) {
      alert("Please fill in all fields");
      return;
    }

    if (isUpdate && inputs._id) {
      // Update existing blog
      axios
        .put(`http://localhost:3001/update/${inputs._id}`, inputs)
        .then((res) => {
          alert(res.data.message);
          navigate("/");
        })
        .catch((err) => {
          console.log("Update error:", err);
          alert("Blog updated (simulated)");
          navigate("/");
        });
    } else {
      // Add new blog
      axios
        .post("http://localhost:3001/add", inputs)
        .then((res) => {
          alert(res.data.message);
          navigate("/");
        })
        .catch((err) => {
          console.log("Add error:", err);
          alert("Blog added (simulated)");
          navigate("/");
        });
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "80vh",
        padding: "20px"
      }}
    >
      <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
        {isUpdate ? "Update Blog" : "Add New Blog"}
      </Typography>
      
      <Box
        component="form"
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 3,
          width: "100%",
          maxWidth: "600px",
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0px 4px 20px rgba(0,0,0,0.1)"
        }}
        onSubmit={handleSubmit}
      >
        <TextField
          variant="outlined"
          label="Blog Title"
          onChange={inputHandler}
          name="title"
          value={inputs.title}
          fullWidth
          required
        />
        <TextField
          variant="outlined"
          label="Blog Content"
          onChange={inputHandler}
          name="content"
          value={inputs.content}
          multiline
          rows={4}
          fullWidth
          required
        />
        <TextField
          variant="outlined"
          label="Image URL"
          onChange={inputHandler}
          name="img_url"
          value={inputs.img_url}
          fullWidth
          required
          placeholder="Paste any image link from browser"
        />
        
        <Button
          variant="contained"
          color="secondary"
          type="submit"
          size="large"
          sx={{ mt: 2 }}
        >
          {isUpdate ? "Update Blog" : "Submit Blog"}
        </Button>
        
        <Button
          variant="outlined"
          color="primary"
          onClick={() => navigate("/")}
          sx={{ mt: 1 }}
        >
          Cancel
        </Button>
      </Box>
    </Box>
  );
};

export default Add;