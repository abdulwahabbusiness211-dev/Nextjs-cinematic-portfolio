"use client";
import {useEffect,useState} from "react";
export default function ThemeToggle(){
 const [theme,setTheme]=useState("dark");
 useEffect(()=>{let saved="dark";try{saved=localStorage.getItem("aw-portfolio-theme")||"dark";}catch{}setTheme(saved);document.documentElement.dataset.theme=saved;},[]);
 function toggle(){const next=theme==="dark"?"light":"dark";setTheme(next);document.documentElement.dataset.theme=next;try{localStorage.setItem("aw-portfolio-theme",next);}catch{}}
 return <button type="button" className="aw-theme-toggle" onClick={toggle} aria-label={theme==="dark"?"Switch to light theme":"Switch to dark theme"}><span className="aw-theme-icon">{theme==="dark"?"☼":"◐"}</span><span>{theme==="dark"?"Light mode":"Dark mode"}</span></button>;
}
