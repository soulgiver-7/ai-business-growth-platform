import mongoose from "mongoose";
const schema = new mongoose.Schema({
  name:{type:String,required:true,trim:true},
  email:{type:String,required:true,trim:true,lowercase:true},
  company:String, source:{type:String,default:"Website"},
  status:{type:String,default:"New"}, budget:{type:Number,default:0},
  interest:String, activity:{type:Number,default:2}
},{timestamps:true});
export const Lead = mongoose.models.Lead || mongoose.model("Lead",schema);
