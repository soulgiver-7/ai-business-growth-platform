import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import {Lead} from "./models/Lead.js";
import {makeText} from "./ai.js";
dotenv.config();
const app=express();
app.use(cors({origin:true}));
app.use(express.json({limit:"1mb"}));
let demo=[
 {_id:"demo1",name:"Aarav Sharma",email:"aarav@example.com",company:"Northstar Labs",source:"Website",status:"Qualified",budget:12000,interest:"Marketing automation",activity:8},
 {_id:"demo2",name:"Mia Patel",email:"mia@example.com",company:"BrightPath",source:"LinkedIn",status:"Contacted",budget:6500,interest:"Content strategy",activity:5},
 {_id:"demo3",name:"Noah Williams",email:"noah@example.com",company:"Orbit Retail",source:"Referral",status:"New",budget:3000,interest:"Social media",activity:2}
];
const db=()=>mongoose.connection.readyState===1;
const score=l=>Math.min(100,Math.round(Math.min(35,(+l.budget||0)/500)+Math.min(35,(+l.activity||0)*3.5)+(l.source==="Referral"?15:l.source==="Website"?12:8)+(l.status==="Qualified"?15:l.status==="Contacted"?8:0)));
const plain=l=>({...l.toObject?.()??l,score:score(l)});
app.get("/api/health",(_q,s)=>s.json({ok:true,database:db()?"connected":"demo-mode"}));
app.get("/api/leads",async(_q,s)=>{try{s.json((db()?await Lead.find().sort({createdAt:-1}):demo).map(plain));}catch{s.status(500).json({message:"Unable to load leads"});}});
app.post("/api/leads",async(q,s)=>{try{if(!q.body.name||!q.body.email)return s.status(400).json({message:"Name and email required"});const l=db()?await Lead.create(q.body):{_id:String(Date.now()),...q.body};if(!db())demo.unshift(l);s.status(201).json(plain(l));}catch{s.status(500).json({message:"Unable to add lead"});}});
app.patch("/api/leads/:id",async(q,s)=>{try{let l;if(db())l=await Lead.findByIdAndUpdate(q.params.id,q.body,{new:true});else{l=demo.find(x=>x._id===q.params.id);if(l)Object.assign(l,q.body);}if(!l)return s.status(404).json({message:"Lead not found"});s.json(plain(l));}catch{s.status(500).json({message:"Unable to update lead"});}});
app.delete("/api/leads/:id",async(q,s)=>{try{if(db())await Lead.findByIdAndDelete(q.params.id);else demo=demo.filter(x=>x._id!==q.params.id);s.status(204).end();}catch{s.status(500).json({message:"Unable to delete lead"});}});
app.post("/api/ai/generate",async(q,s)=>{const {kind,prompt,audience}=q.body||{};if(!["content","followup","campaign"].includes(kind))return s.status(400).json({message:"Invalid generation type"});try{s.json({text:await makeText({kind,prompt,audience})});}catch{s.status(502).json({message:"AI generation failed. Check server configuration."});}});
if(process.env.MONGODB_URI)mongoose.connect(process.env.MONGODB_URI).then(()=>console.log("MongoDB connected")).catch(e=>console.error("MongoDB error:",e.message));
const port=process.env.PORT||5000;app.listen(port,()=>console.log(`API listening on ${port}`));
