import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Menu,
  MenuItem
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import MapIcon from "@mui/icons-material/Map";
import LogoutIcon from "@mui/icons-material/Logout";
import SettingsIcon from "@mui/icons-material/Settings";
import PeopleIcon from "@mui/icons-material/People";
import PlaceIcon from "@mui/icons-material/Place";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";

// ===========================
//       DATOS SIMULADOS
// ===========================

const frequentRoutes = [
  { id: 1, name: "Constitución de 1917 → Santa Martha", frecuencia: "Alta" },
  { id: 2, name: "Ermita Iztapalapa → Cabeza de Juárez", frecuencia: "Media" },
  { id: 3, name: "Central de Abasto → Av. Tláhuac", frecuencia: "Alta" },
  { id: 4, name: "UACM Casa Libertad → Peñón Viejo", frecuencia: "Baja" },
];

const totalVehicles = 0;

// ===========================
//     COMPONENTE PRINCIPAL
// ===========================

export default function Home() {

  const [anchorEl, setAnchorEl] = useState(null);

  const handleOpenMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const navigate = useNavigate();

  const handleLogout = () => {
  localStorage.removeItem("isLogged");
  navigate("/login");
  };



  const handleCloseMenu = (option) => {
    setAnchorEl(null);
    if (option) alert(`Seleccionaste: ${option}`);
  };

  return (
    <Box sx={{ display: "flex", height: "100vh", backgroundColor: "#E9EEF7" }}>

      {/* MENÚ LATERAL */}
      <Drawer
        variant="permanent"
        sx={{
          width: 240,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: 240,
            backgroundColor: "#0D47A1",
            color: "white",
          },
        }}
      >
        <Box sx={{ p: 3, textAlign: "center" }}>
          <Typography variant="h5" sx={{ fontWeight: "bold" }}>
            Panel
          </Typography>
        </Box>

        <List>



        
          <ListItem
              button
              onClick={() => navigate("/home")}
              sx={{ cursor: "pointer" }}>
              <ListItemIcon sx={{ color: "white" }}><DashboardIcon /></ListItemIcon>
              <ListItemText primary="Inicio" />
          </ListItem>





      

          <ListItem button>
            <ListItemIcon sx={{ color: "white" }}><MapIcon /></ListItemIcon>
            <ListItemText primary="Rutas" />
          </ListItem>





          <ListItem button component="a" href="/usuarios">
            <ListItemIcon sx={{ color: "white" }}><PeopleIcon /></ListItemIcon>
            <ListItemText primary="Usuarios" />
          </ListItem>




          
          <ListItem button onClick={handleLogout} sx={{ cursor: "pointer" }}>
            <ListItemIcon sx={{ color: "white" }}><LogoutIcon /></ListItemIcon>
            <ListItemText primary="Cerrar sesión" />
          </ListItem>









        </List>
      </Drawer>

      {/* CONTENIDO PRINCIPAL */}
      <Box sx={{ flexGrow: 1, p: 4, overflowY: "auto" }}>
        <Typography variant="h4" sx={{ mb: 4, fontWeight: "bold" }}>
          Dashboard de Monitoreo 🛣️
        </Typography>

        {/* TARJETA ESTADÍSTICA (solo una) */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={6}>
            <Card sx={{ p: 3, background: "white", boxShadow: 4 }}>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                  Vehículos Registrados
                </Typography>
                <Typography variant="h3" color="primary" sx={{ mt: 1 }}>
                  {totalVehicles}
                </Typography>
                <DirectionsCarIcon sx={{ fontSize: 45, color: "#1565C0" }} />
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* RUTAS FRECUENTADAS */}
        <Card sx={{ p: 3, mb: 4, background: "white", boxShadow: 4 }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
            Rutas Frecuentadas (Iztapalapa) 📍
          </Typography>

          <List dense>
            {frequentRoutes.map((route) => (
              <ListItem key={route.id} sx={{ borderBottom: "1px solid #ececec" }}>
                <ListItemIcon>
                  <PlaceIcon color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary={route.name}
                  secondary={`Frecuencia: ${route.frecuencia}`}
                />
              </ListItem>
            ))}
          </List>
        </Card>

        {/* ===========================
                BOTÓN DESPLEGABLE
        ============================ */}
        <Box sx={{ mt: 4, textAlign: "center" }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
            Seleccione su vehículo
          </Typography>

          <Button
            variant="contained"
            sx={{
              backgroundColor: "#0D47A1",
              "&:hover": { backgroundColor: "#1565C0" },
              fontSize: "16px",
              px: 4,
            }}
            onClick={handleOpenMenu}
          >
            Seleccione su vehículo
          </Button>

          {/* MENÚ DESPLEGABLE */}
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => handleCloseMenu(null)}
          >
            <MenuItem onClick={() => handleCloseMenu("Carro Propio")}>
              <DirectionsCarIcon sx={{ mr: 1 }} /> Carro Propio
            </MenuItem>

            <MenuItem onClick={() => handleCloseMenu("Transporte Público")}>
              <DirectionsBusIcon sx={{ mr: 1 }} /> Transporte Público
            </MenuItem>
          </Menu>
        </Box>
      </Box>
    </Box>
  );
}
