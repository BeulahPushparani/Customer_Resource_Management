const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema({

  dealName:{
    type:String,
    required:true
  },

  customer:{
    type:String,
    required:true
  },

  amount:{
    type:Number,
    required:true
  },

  stage:{
    type:String,
    enum:[
      "Prospecting",
      "Negotiation",
      "Proposal",
      "Won",
      "Lost"
    ],
    default:"Prospecting"
  },

  expectedClosingDate:{
    type:Date
  }

},
{
  timestamps:true
});

module.exports =
mongoose.model(
"Sale",
saleSchema
);