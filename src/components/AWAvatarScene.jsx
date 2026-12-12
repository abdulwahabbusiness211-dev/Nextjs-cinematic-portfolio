"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";

function Arm({ side, gesture, speaking }) {
  const pivot = useRef();
  const hand = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!pivot.current) return;
    const left = side === "left";
    let z = left ? 0.12 : -0.12;
    let x = left ? 0.04 : -0.04;
    if (gesture === "welcome") { z = left ? 1.05 : -1.05; x = left ? -.12 : -.12; }
    if (gesture === "present") { z = left ? .78 : -.92; x = left ? -.24 : .18; }
    if (gesture === "point") { z = left ? .18 : -1.18; x = left ? 0 : -.08; }
    if (gesture === "listen") { z = left ? .08 : -.62; x = left ? .05 : -.35; }
    const wave = gesture === "welcome" ? Math.sin(t * 4.2) * .16 : Math.sin(t * 1.2 + (left ? 0 : 1)) * .025;
    pivot.current.rotation.z += (z + (left ? wave : -wave) - pivot.current.rotation.z) * .09;
    pivot.current.rotation.x += (x - pivot.current.rotation.x) * .08;
    if (hand.current) hand.current.rotation.z = Math.sin(t * 2 + (left ? 0 : 1)) * (speaking ? .12 : .035);
  });
  return <group ref={pivot} position={[side === "left" ? -.72 : .72, -.32, .05]}>
    <mesh position={[0,-.36,0]} rotation={[0,0,side === "left" ? -.12 : .12]}>
      <capsuleGeometry args={[.115,.53,6,12]} />
      <meshStandardMaterial color="#202630" roughness={.42} metalness={.16}/>
    </mesh>
    <group ref={hand} position={[0,-.68,.02]}>
      <mesh scale={[.14,.17,.1]}><sphereGeometry args={[1,20,16]}/><meshStandardMaterial color="#bd8567" roughness={.62}/></mesh>
      <mesh position={[side === "left" ? .09 : -.09,-.015,.015]} rotation={[0,0,side === "left" ? -.45 : .45]} scale={[.055,.13,.055]}><capsuleGeometry args={[.5,.7,4,8]}/><meshStandardMaterial color="#bd8567"/></mesh>
    </group>
  </group>;
}
function Character({ speaking, gesture }) {
  const group = useRef(), mouth = useRef(), head = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = Math.sin(t * .42) * .10;
      group.current.position.y = Math.sin(t * 1.15) * .035;
    }
    if (head.current) {
      head.current.rotation.y = Math.sin(t * .72) * .07;
      head.current.rotation.x = Math.sin(t * .9) * .025;
    }
    if (mouth.current) mouth.current.scale.y = speaking ? .055 + Math.abs(Math.sin(t * 12)) * .12 : .035;
  });
  return <group ref={group} position={[0,-.15,0]}>
    <mesh position={[0,-1.18,-.03]} scale={[1.08,.84,.55]}><sphereGeometry args={[1,48,32]}/><meshStandardMaterial color="#171c25" roughness={.36} metalness={.28}/></mesh>
    <mesh position={[0,-.82,.39]} scale={[.28,.6,.12]} rotation={[0,0,-.16]}><boxGeometry args={[1,1,1]}/><meshStandardMaterial color="#252b36" roughness={.42}/></mesh>
    <mesh position={[0,-.82,.39]} scale={[.28,.6,.12]} rotation={[0,0,.16]}><boxGeometry args={[1,1,1]}/><meshStandardMaterial color="#252b36" roughness={.42}/></mesh>
    <mesh position={[0,-.66,.42]} scale={[.18,.22,.08]}><coneGeometry args={[1,1.25,5]}/><meshStandardMaterial color="#ff6b1a"/></mesh>
    <mesh position={[0,-.16,0]} scale={[.25,.42,.25]}><cylinderGeometry args={[.72,.82,1,24]}/><meshStandardMaterial color="#a96f55" roughness={.72}/></mesh>
    <mesh position={[0,-.42,.48]} scale={[.35,.055,.055]}><boxGeometry args={[1,1,1]}/><meshStandardMaterial color="#ff6b1a" metalness={.25}/></mesh>
    <Arm side="left" gesture={gesture} speaking={speaking}/>
    <Arm side="right" gesture={gesture} speaking={speaking}/>
    <group ref={head}>
      <mesh position={[-.77,.47,0]} scale={[.17,.25,.16]}><sphereGeometry args={[1,24,24]}/><meshStandardMaterial color="#a96f55"/></mesh>
      <mesh position={[.77,.47,0]} scale={[.17,.25,.16]}><sphereGeometry args={[1,24,24]}/><meshStandardMaterial color="#a96f55"/></mesh>
      <mesh position={[0,.54,.02]} scale={[.74,.91,.61]}><sphereGeometry args={[1,64,48]}/><meshStandardMaterial color="#bd8567" roughness={.62}/></mesh>
      <mesh position={[0,1.12,-.02]} scale={[.78,.48,.64]}><sphereGeometry args={[1,48,32]}/><meshStandardMaterial color="#17191f" roughness={.5}/></mesh>
      <mesh position={[-.3,1.04,.43]} scale={[.34,.2,.18]} rotation={[.1,0,-.28]}><sphereGeometry args={[1,32,24]}/><meshStandardMaterial color="#20232b"/></mesh>
      <mesh position={[.08,1.1,.49]} scale={[.42,.2,.16]} rotation={[.04,0,.14]}><sphereGeometry args={[1,32,24]}/><meshStandardMaterial color="#20232b"/></mesh>
      <mesh position={[.45,1,.35]} scale={[.27,.18,.18]} rotation={[0,0,.3]}><sphereGeometry args={[1,32,24]}/><meshStandardMaterial color="#20232b"/></mesh>
      <mesh position={[-.29,.68,.55]} scale={[.2,.045,.035]}><sphereGeometry args={[1,24,16]}/><meshStandardMaterial color="#252027"/></mesh>
      <mesh position={[.29,.68,.55]} scale={[.2,.045,.035]}><sphereGeometry args={[1,24,16]}/><meshStandardMaterial color="#252027"/></mesh>
      <mesh position={[-.28,.49,.55]} scale={[.13,.09,.055]}><sphereGeometry args={[1,24,16]}/><meshStandardMaterial color="#f4e9df"/></mesh>
      <mesh position={[.28,.49,.55]} scale={[.13,.09,.055]}><sphereGeometry args={[1,24,16]}/><meshStandardMaterial color="#f4e9df"/></mesh>
      <mesh position={[-.27,.49,.6]} scale={[.047,.058,.035]}><sphereGeometry args={[1,20,16]}/><meshStandardMaterial color="#382a24"/></mesh>
      <mesh position={[.29,.49,.6]} scale={[.047,.058,.035]}><sphereGeometry args={[1,20,16]}/><meshStandardMaterial color="#382a24"/></mesh>

      <mesh position={[-.28,.49,.635]}><torusGeometry args={[.17,.022,10,40]}/><meshStandardMaterial color="#18283c" metalness={.55} roughness={.25}/></mesh>
      <mesh position={[.28,.49,.635]}><torusGeometry args={[.17,.022,10,40]}/><meshStandardMaterial color="#18283c" metalness={.55} roughness={.25}/></mesh>
      <mesh position={[0,.49,.65]} scale={[.16,.025,.025]}><boxGeometry args={[1,1,1]}/><meshStandardMaterial color="#18283c" metalness={.55}/></mesh>
      <mesh position={[-.48,.5,.42]} rotation={[0,0,-.08]} scale={[.24,.025,.025]}><boxGeometry args={[1,1,1]}/><meshStandardMaterial color="#18283c" metalness={.5}/></mesh>
      <mesh position={[.48,.5,.42]} rotation={[0,0,.08]} scale={[.24,.025,.025]}><boxGeometry args={[1,1,1]}/><meshStandardMaterial color="#18283c" metalness={.5}/></mesh>
      <mesh position={[0,.3,.62]} scale={[.1,.18,.12]}><sphereGeometry args={[1,24,24]}/><meshStandardMaterial color="#ad7359"/></mesh>
      <mesh ref={mouth} position={[0,.08,.585]} scale={[.14,.035,.025]}><sphereGeometry args={[1,24,16]}/><meshStandardMaterial color="#542b2a"/></mesh>
    </group>
  </group>;
}
function Scene({ speaking, gesture }) {
  return <>
    <ambientLight intensity={1.25}/>
    <directionalLight position={[3,4,5]} intensity={2.2} color="#fff0df"/>
    <pointLight position={[-3,1,2]} intensity={3.2} color="#ff6b1a"/>
    <pointLight position={[2,-2,-2]} intensity={1.8} color="#5578a8"/>
    <mesh rotation={[1.18,0,0]} position={[0,-.02,-.9]}><torusGeometry args={[1.48,.012,8,100]}/><meshStandardMaterial color="#ff6b1a" emissive="#ff6b1a" emissiveIntensity={1.2}/></mesh>
    <mesh rotation={[1.18,.35,0]} position={[0,-.02,-.92]}><torusGeometry args={[1.65,.006,8,100]}/><meshStandardMaterial color="#9aabc0" emissive="#25374f" emissiveIntensity={.9}/></mesh>
    <Character speaking={speaking} gesture={gesture}/>
  </>;
}
export default function AWAvatarScene({ speaking = false, gesture = "present" }) {
  return <Canvas dpr={[1,1.5]} camera={{position:[0,.08,5.2],fov:36}} gl={{alpha:true,antialias:true,powerPreference:"low-power"}} onCreated={({gl})=>gl.setClearColor("#0b0d11",0)}><Scene speaking={speaking} gesture={gesture}/></Canvas>;
}