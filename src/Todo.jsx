import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Paper,
  Stack,
  Divider,
  Card,
  CardContent,
  CircularProgress,
  Box,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import CancelIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Check";
import ChecklistIcon from "@mui/icons-material/Checklist"; // ✅ Icon for heading
import axios from "axios";
import { API_URL } from "./utils/uri";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion } from "framer-motion"; // ✅ animations

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch todos
  const fetchTodos = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/getalltodo`);
      setTodos(res.data.todos);
    } catch (err) {
      toast.error("Failed to fetch todos");
    } finally {
      setLoading(false);
    }
  };

  // Add new todo
  const addTodo = async () => {
    if (!newTodo.trim()) {
      toast.warn("Please enter a todo before adding!");
      return;
    }
    try {
      await axios.post(`${API_URL}/addwork`, { todo: newTodo });
      toast.success("Todo added successfully!");
      setNewTodo("");
      fetchTodos();
    } catch (err) {
      toast.error(err.response?.data?.error || "Error adding todo");
    }
  };

  // Start editing
  const startEditing = (todo) => {
    setEditingId(todo._id);
    setEditingText(todo.todo);
  };

  // Cancel editing
  const cancelEditing = () => {
    setEditingId(null);
    setEditingText("");
  };

  // Save updated todo
  const saveUpdate = async (id) => {
    if (!editingText.trim()) {
      toast.warn("Todo cannot be empty!");
      return;
    }
    try {
      await axios.put(`${API_URL}/update/${id}`, { todo: editingText });
      toast.success("Todo updated successfully!");
      setEditingId(null);
      setEditingText("");
      fetchTodos();
    } catch (err) {
      toast.error(err.response?.data?.error || "Error updating todo");
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/delete/${id}`);
      toast.success("Todo deleted successfully!");
      fetchTodos();
    } catch (err) {
      toast.error("Error deleting todo");
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <Container maxWidth="sm" sx={{ mt: 5, mb: 5 }}>
      <Card elevation={6} sx={{ borderRadius: 3 }}>
        <CardContent>
          {/* 🔥 Sleek Animated Heading */}
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Stack
              direction="row"
              spacing={1.5}
              justifyContent="center"
              alignItems="center"
              sx={{ mb: 3 }}
            >
              {/* ✅ Floating Icon with Pulse */}
              <motion.div
                animate={{ y: [0, -6, 0], scale: [1, 1.1, 1] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                }}
              >
                <ChecklistIcon sx={{ fontSize: 46, color: "primary.main" }} />
              </motion.div>

              {/* ✅ Gradient Shimmer Text */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                  delay: 0.3,
                }}
              >
                <Typography
                  variant="h3"
                  align="center"
                  gutterBottom
                  sx={{
                    fontWeight: 800,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    background: "linear-gradient(90deg, #1976d2, #42a5f5, #1976d2)",
                    backgroundSize: "200% auto",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    animation: "shimmer 4s linear infinite",
                    "@keyframes shimmer": {
                      "0%": { backgroundPosition: "0% center" },
                      "100%": { backgroundPosition: "200% center" },
                    },
                  }}
                >
                  Todo App
                </Typography>
              </motion.div>
            </Stack>
          </motion.div>

          {/* Input + Add Button */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{ mb: 3 }}
          >
            <TextField
              fullWidth
              label="Enter new todo"
              variant="outlined"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
            />
            <Button
              variant="contained"
              color="primary"
              onClick={addTodo}
              sx={{ minWidth: { xs: "100%", sm: "120px" } }}
              disabled={!newTodo.trim()}
            >
              Add
            </Button>
          </Stack>

          <Divider sx={{ mb: 2 }} />

          {/* Todo List */}
          <List>
            {loading ? (
              <Box display="flex" justifyContent="center" sx={{ my: 4 }}>
                <CircularProgress color="primary" />
              </Box>
            ) : todos.length === 0 ? (
              <Typography align="center" color="text.secondary">
                No todos yet. Add one!
              </Typography>
            ) : (
              todos.map((todo) => (
                <Paper
                  key={todo._id}
                  elevation={2}
                  sx={{
                    mb: 2,
                    p: 1,
                    borderRadius: 2,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <ListItem disableGutters sx={{ flexGrow: 1 }}>
                    {editingId === todo._id ? (
                      <TextField
                        fullWidth
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        variant="outlined"
                        size="small"
                      />
                    ) : (
                      <ListItemText
                        primary={todo.todo}
                        primaryTypographyProps={{
                          variant: "body1",
                          sx: { wordBreak: "break-word" },
                        }}
                      />
                    )}
                  </ListItem>

                  <Stack direction="row" spacing={1}>
                    {editingId === todo._id ? (
                      <>
                        <IconButton
                          onClick={() => saveUpdate(todo._id)}
                          color="success"
                        >
                          <SaveIcon />
                        </IconButton>
                        <IconButton onClick={cancelEditing} color="warning">
                          <CancelIcon />
                        </IconButton>
                      </>
                    ) : (
                      <>
                        <IconButton
                          onClick={() => startEditing(todo)}
                          color="primary"
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          onClick={() => deleteTodo(todo._id)}
                          color="error"
                        >
                          <DeleteIcon />
                        </IconButton>
                      </>
                    )}
                  </Stack>
                </Paper>
              ))
            )}
          </List>
        </CardContent>
      </Card>

      {/* Toast container for notifications */}
      <ToastContainer position="bottom-right" autoClose={1500} />
    </Container>
  );
}

export default App;
