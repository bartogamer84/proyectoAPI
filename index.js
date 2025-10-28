import express from "express";
import { connectDB } from "./db.js";
import { Card } from "./models/Card.js";
const app = express();
const PORT = process.env.PORT || 3000;
connectDB();

app.use(express.json());

//create card
app.post("/createCard", async (req, res) => {
  try {
    const card = await Card.create(req.body);
    res.status(201).json({
      success: true,
      message: "Carta creada exitosamente",
      data: card
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error al crear la carta",
      error: error.message
    });
  }
});

//Obtener todas las cartas
app.get("/getCards", async (req, res) => {
  try {
    const cards = await Card.find();
    res.status(200).json({
      success: true,
      message: "Cartas obtenidas",
      count: cards.length,
      data: cards
    });
  } catch (error) {
    console.error(error),
    res.status(500).json({
      success: false,
      message: "Error al obtener las cartas",
      error: error.message
    });
  }
})

//Obtener la carta por ID
app.get("/getCard/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const card = await Card.findById(id);

    if(!card) {
      return res.status(404).json({
        success: false,
        message: "Carta no encontrada"
      });
    }

    res.status(200).json({
      success: true,
      message: "Carta encontrada",
      data: card
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error al obtener la carta",
      error: error.message
    });
  }
});

//Actualizar carta por ID
app.put("/updateCard/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const card = await Card.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if(!card) {
      return res.status(404).json({
        success:false,
        message: "Carta no encontrada"
      });
    }

    res.status(200).json({
      success: true,
      message: "Carta actualizada",
      data: card
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error al actualizar",
      error: error.message
    });
  }
});

//Actualizar todas las cartas 
app.put("/updateAllCards", async (req, res) => {
  try {
    const result = await Card.updateMany({}, req.body, { runValidators: true });
    
    res.status(200).json({
      success: true,
      message: "Todas las cartas actualizadas",
      modifiedCount: result.modifiedCount,
      matchedCount: result.matchedCount
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error al actualizar todas las cartas", 
      error: error.message
    });
  }
});

//Eliminar carta por ID
app.delete("/deleteCard/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const card = await Card.findByIdAndDelete(id);

    if(!card) {
      return res.status(404).json({
        success: false, 
        message: "Carta no encontrada"
      });
    }

    res.status(200).json({
      success: true,
      message: "Carta eliminada exitosamente",
      data: card
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false, 
      message: "Error al eliminar la carta",
      error: error.message
    })
  }
})

//app representa al servidor

app.post("/send", (req, res) => {
  const { user, email } = req.body;
  console.log("Datos recibidos: " + user + " " + email);
  //
  res.status(200).send("Data received succesfuly");
});

app.listen(3000, () => {
  console.log("Servidor Ejecutandose en http://localhost:3000");
});
