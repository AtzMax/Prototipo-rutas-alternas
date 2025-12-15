import React, { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody
} from "@mui/material";

export default function Users() {

  const [form, setForm] = useState({
    nombre: "",
    rfc: "",
    tipoSangre: "",
    nacionalidad: "",
  });

  const [usuarios, setUsuarios] = useState([]);

  // Cargar usuarios guardados
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("usuarios")) || [];
    setUsuarios(stored);
  }, []);

  // Manejar cambios de inputs
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Guardar usuario
  const handleSave = () => {
    const updated = [...usuarios, form];
    setUsuarios(updated);
    localStorage.setItem("usuarios", JSON.stringify(updated));

    alert("Usuario registrado");

    setForm({
      nombre: "",
      rfc: "",
      tipoSangre: "",
      nacionalidad: "",
    });
  };

  return (
    <Box sx={{ p: 4 }}>

      <Typography variant="h4" sx={{ mb: 4, fontWeight: "bold" }}>
        Registro de Usuarios 👤
      </Typography>

      <Grid container spacing={3}>

        {/* FORMULARIO */}
        <Grid item xs={12} md={5}>
          <Card sx={{ p: 3, background: "white", boxShadow: 4 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
                Registrar Usuario
              </Typography>

              <TextField
                label="Nombre completo"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                fullWidth
                sx={{ mb: 2 }}
              />

              <TextField
                label="RFC"
                name="rfc"
                value={form.rfc}
                onChange={handleChange}
                fullWidth
                sx={{ mb: 2 }}
              />

              <TextField
                label="Tipo de sangre"
                name="tipoSangre"
                value={form.tipoSangre}
                onChange={handleChange}
                fullWidth
                sx={{ mb: 2 }}
              />

              <TextField
                label="Nacionalidad"
                name="nacionalidad"
                value={form.nacionalidad}
                onChange={handleChange}
                fullWidth
                sx={{ mb: 2 }}
              />

              <Button
                variant="contained"
                onClick={handleSave}
                sx={{
                  backgroundColor: "#0D47A1",
                  "&:hover": { backgroundColor: "#1565C0" },
                }}
                fullWidth
              >
                Guardar Datos Actuales
              </Button>
            </CardContent>
          </Card>
        </Grid>

      </Grid>
    </Box>
  );
}
