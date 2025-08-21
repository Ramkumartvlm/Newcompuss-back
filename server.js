import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./mongoose.js";
import Quote from "./schema.js";
import req from "express/lib/request.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 6000;

//For Get Methods

app.get('/',(req,res)=>{
  res.send("iT is get router");
  
})

app.get('/api/quotes', async (req,res)=>{
  try {
   const quotes = await Quote.find().sort({createdAt: -1});
   res.status(200).json(quotes);
  }catch(err){
     res.send(500).json({
      message: "Error fetching quotes",})
  }
})

// For Post method

app.post('/api/quotes', async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ message: "Text is required" });
    }

    const created = await Quote.create({ text: text.trim() });

    res.status(201).json(created);

  } catch (error) {
    res.status(500).json({ message: `Error creating quote: ${error.message}` });
  }
});

// for put methods

app.put('/api/quotes/:id', async (req,res)=>{

  const {id} = req.params;
  const { text } = req.body;

if( !mongoose.Types.ObjectId.isValid(id) ){

  return res.status(400).json({ message: "Invalid ID format" });
}

if (!text || !text.trim()) {
      return res.status(400).json({ message: "Text is required" });
    }

    const updated = await Quote.findByIdAndUpdate(
      id,
      {text: text.trim()},
      {new: true, runValidators: true}
    )

    if(!updated){
      return res.status(404).json({ message: "Quote not found"})
    }

  res.status(200).json({
    message: "Quote updated successfully",
    updatedQuote: updated,
  });
})

//For delete methods

app.delete('/api/quotes/:id', async (req,res)=>{
 
  const { id } = req.params;

if( !mongoose.Types.ObjectId.isValid(id) ){

  return res.status(400).json({ message: "Invalid ID format" });
}

const deleted = await Quote.findByIdAndDelete(id);

if(!deleted){
  return res.status(404).json({ message: "Quote not found" });
}

res.status(200).json({
  message: "Quote deleted successfully",
  deletedQuote: deleted,

})})

connectDB();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});