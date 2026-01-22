import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Grid,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  // Fetch blogs
  useEffect(() => {
    axios
      .get("http://localhost:3001/get")
      .then((res) => {
        console.log("Blogs received:", res.data);
        setBlogs(res.data);
      })
      .catch((err) => {
        console.log("Error fetching blogs:", err);
        // Fallback data for testing
        setBlogs([
          {
            _id: 1,
            title: "Travel",
            content: "Travel the world!!!!",
            img_url: "https://images.unsplash.com/photo-1506929562872-bb421503ef21"
          },
          {
            _id: 2,
            title: "Art",
            content: "Art!!!!!!!!!!!",
            img_url: "https://images.unsplash.com/photo-1541961017774-22349e4a1262"
          },
          {
            _id: 3,
            title: "Food",
            content: "Food is Art!!!!!",
            img_url: "https://images.unsplash.com/photo-1565958011703-44f9829ba187"
          }
        ]);
      });
  }, []);

  // Delete blog
  const deleteBlog = (id) => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      axios
        .delete(`http://localhost:3001/delete/${id}`)
        .then((res) => {
          alert(res.data.message);
          setBlogs(blogs.filter((blog) => blog._id !== id));
        })
        .catch((err) => {
          console.log("Delete error:", err);
          // Simulate delete for testing
          setBlogs(blogs.filter((blog) => blog._id !== id));
          alert("Blog deleted (simulated)");
        });
    }
  };

  // Update blog - navigate to Add.jsx with blog data
  const updateBlog = (blog) => {
    navigate("/add", { 
      state: {
        _id: blog._id,
        title: blog.title,
        content: blog.content,
        img_url: blog.img_url
      }
    });
  };

  return (
    <Box sx={{ margin: "40px" }}>
      <Grid container spacing={4}>
        {blogs.map((blog) => (
          <Grid item xs={12} sm={6} md={4} key={blog._id}>
            <Card sx={{ height: "100%", display: "flex", flexDirection: "column", boxShadow: 3 }}>
              <CardMedia
                component="img"
                height="200"
                image={blog.img_url}
                alt={blog.title}
                sx={{ objectFit: "cover" }}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography gutterBottom variant="h5" component="div">
                  {blog.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {blog.content}
                </Typography>
                <Box sx={{ display: "flex", justifyContent: "center", gap: 1 }}>
                  <Button
                    variant="contained"
                    color="error"
                    size="small"
                    onClick={() => deleteBlog(blog._id)}
                  >
                    DELETE
                  </Button>
                  <Button
                    variant="contained"
                    color="secondary"
                    size="small"
                    onClick={() => updateBlog(blog)}
                  >
                    UPDATE
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Home;