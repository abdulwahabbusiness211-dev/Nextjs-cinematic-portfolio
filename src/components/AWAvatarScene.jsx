"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";

function Character({ speaking }) {
  const group = useRef();
  const mouth = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.42) * 0.13;
      group.current.rotation.x = Math.sin(t * 0.7) * 0.025;
      group.current.position.y = Math.sin(t * 1.1) * 0.045;
    }
    if (mouth.current) mouth.current.scale.y = speaking ? 0.055 + Math.abs(Math.sin(t * 12)) * 0.12 : 0.035;
  });
  return <group ref={group} position={[0, -0.05, 0]}>
    <mesh position={[0,-1.18,-0.03]} scale={[1.08,.84,.55]}><sphereGeometry args={[1,48,32]} /><meshStandardMaterial color="#171c25" roughness={.36} metalness={.28} /></mesh>
    <mesh position={[0,-.82,.39]} scale={[.28,.6,.12]} rotation={[0,0,-.16]}><boxGeometry args={[1,1,1]} /><meshStandardMaterial color="#252b36" roughness={.42} /></mesh>
    <mesh position={[0,-.82,.39]} scale={[.28,.6,.12]} rotation={[0,0,.16]}><boxGeometry args={[1,1,1]} /><meshStandardMaterial color="#252b36" roughness={.42} /></mesh>
    <mesh position={[0,-.66,.42]} scale={[.18,.22,.08]}><coneGeometry args={[1,1.25,5]} /><meshStandardMaterial color="#ff6b1a" /></mesh>
    <mesh position={[0,-.16,0]} scale={[.25,.42,.25]}><cylinderGeometry args={[.72,.82,1,24]} /><meshStandardMaterial color="#a96f55" roughness={.72} /></mesh>
    <mesh position={[-.77,.47,0]} scale={[.17,.25,.16]}><sphereGeometry args={[1,24,24]} /><meshStandardMaterial color="#a96f55" /></mesh>
    <mesh position={[.77,.47,0]} scale={[.17,.25,.16]}><sphereGeometry args={[1,24,24]} /><meshStandardMaterial color="#a96f55" /></mesh>
    <mesh position={[0,.54,.02]} scale={[.74,.91,.61]}><sphereGeometry args={[1,64,48]} /><meshStandardMaterial color="#bd8567" roughness={.62} /></mesh>
    <mesh position={[0,1.12,-.02]} scale={[.78,.48,.64]}><sphereGeometry args={[1,48,32]} /><meshStandardMaterial color="#17191f" roughness={.5} /></mesh>
    <mesh position={[-.3,1.04,.43]} scale={[.34,.2,.18]} rotation={[.1,0,-.28]}><sphereGeometry args={[1,32,24]} /><meshStandardMaterial color="#20232b" /></mesh>
    <mesh position={[.08,1.1,.49]} scale={[.42,.2,.16]} rotation={[.04,0,.14]}><sphereGeometry args={[1,32,24]} /><meshStandardMaterial color="#20232b" /></mesh>
    <mesh position={[.45,1,.35]} scale={[.27,.18,.18]} rotation={[0,0,.3]}><sphereGeometry args={[1,32,24]} /><meshStandardMaterial color="#20232b" /></mesh>
    <mesh position={[-.29,.68,.55]} scale={[.2,.045,.035]}><sphereGeometry args={[1,24,16]} /><meshStandardMaterial color="#252027" /></mesh>
    <mesh position={[.29,.68,.55]} scale={[.2,.045,.035]}><sphereGeometry args={[1,24,16]} /><meshStandardMaterial color="#252027" /></mesh>
    <mesh position={[-.28,.49,.55]} scale={[.13,.09,.055]}><sphereGeometry args={[1,24,16]} /><meshStandardMaterial color="#f4e9df" /></mesh>
    <mesh position={[.28,.49,.55]} scale={[.13,.09,.055]}><sphereGeometry args={[1,24,16]} /><meshStandardMaterial color="#f4e9df" /></mesh>
    <mesh position={[-.27,.49,.6]} scale={[.047,.058,.035]}><sphereGeometry args={[1,20,16]} /><meshStandardMaterial color="#382a24" /></mesh>
    <mesh position={[.29,.49,.6]} scale={[.047,.058,.035]}><sphereGeometry args={[1,20,16]} /><meshStandardMaterial color="#382a24" /></mesh>
    <mesh position={[0,.3,.62]} scale={[.1,.18,.12]}><sphereGeometry args={[1,24,24]} /><meshStandardMaterial color="#ad7359" /></mesh>
    <mesh ref={mouth} position={[0,.08,.585]} scale={[.14,.035,.025]}><sphereGeometry args={[1,24,16]} /><meshStandardMaterial color="#542b2a" /></mesh>
    <mesh position={[0,-.42,.48]} scale={[.35,.055,.055]}><boxGeometry args={[1,1,1]} /><meshStandardMaterial color="#ff6b1a" metalness={.25} /></mesh>
  </group>;
}
function Scene({ speaking }) {
  return <>
    <ambientLight intensity={1.25} />
    <directionalLight position={[3,4,5]} intensity={2.2} color="#fff0df" />
    <pointLight position={[-3,1,2]} intensity={3.2} color="#ff6b1a" />
    <pointLight position={[2,-2,-2]} intensity={1.8} color="#5578a8" />
    <mesh rotation={[1.18,0,0]} position={[0,-.02,-.9]}><torusGeometry args={[1.48,.012,8,100]} /><meshStandardMaterial color="#ff6b1a" emissive="#ff6b1a" emissiveIntensity={1.2} /></mesh>
    <mesh rotation={[1.18,.35,0]} position={[0,-.02,-.92]}><torusGeometry args={[1.65,.006,8,100]} /><meshStandardMaterial color="#9aabc0" emissive="#25374f" emissiveIntensity={.9} /></mesh>
    <Character speaking={speaking} />
  </>;
}
export default function AWAvatarScene({ speaking = false }) {
  return <Canvas dpr={[1,1.5]} camera={{position:[0,.08,4.7],fov:34}} gl={{alpha:false,antialias:true,powerPreference:"low-power"}} onCreated={({gl}) => gl.setClearColor("#0b0d11",1)}><Scene speaking={speaking} /></Canvas>;
}
