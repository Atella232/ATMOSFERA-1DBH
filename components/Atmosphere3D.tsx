import React, { useEffect, useRef, useState, useMemo } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { LayerInfo } from '../types';
import { useLanguage } from '../context/LanguageContext';

// --- 1. PURE 3D COMPONENT (Memoized) ---
// This component only re-renders if activeLayer or camDist changes, NOT when language changes.
interface ThreeSceneProps {
  activeLayer: string;
  camDist: number;
}

const ThreeScene = React.memo(({ activeLayer, camDist }: ThreeSceneProps) => {
  const mountRef = useRef<HTMLDivElement>(null);
  
  // Refs to store Three.js objects
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationRef = useRef<number>(0);
  const layerGroupsRef = useRef<Record<string, THREE.Group>>({});
  
  // Animation Logic Objects
  const objectsRef = useRef<{
    earth?: THREE.Mesh;
    clouds?: THREE.Mesh;
    balloon?: THREE.Mesh;
    issPivot?: THREE.Group;
    aurora?: THREE.Mesh;
    meteors: THREE.Mesh[];
    sats: THREE.Group[];
  }>({ meteors: [], sats: [] });

  // --- INITIALIZATION (Run once) ---
  useEffect(() => {
    if (!mountRef.current) return;

    // Cleanup previous scene if any (safety check)
    while (mountRef.current.firstChild) {
      mountRef.current.removeChild(mountRef.current.firstChild);
    }

    // 1. SETUP
    const width = mountRef.current.clientWidth || 600; // Fallback width
    const height = mountRef.current.clientHeight || 600; // Fallback height
    
    // Safety check for valid distance, default to 20 if NaN/undefined
    const initialDist = (camDist && !isNaN(camDist)) ? camDist : 20;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050510);
    scene.fog = new THREE.FogExp2(0x050510, 0.002);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = initialDist; 
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Limit pixel ratio for performance
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 7;
    controls.maxDistance = 60;
    controls.enablePan = false;
    controlsRef.current = controls;

    // 2. LIGHTS
    const ambientLight = new THREE.AmbientLight(0x404040, 1.5);
    scene.add(ambientLight);
    const sunLight = new THREE.DirectionalLight(0xffffff, 2);
    sunLight.position.set(50, 30, 50);
    scene.add(sunLight);
    const backLight = new THREE.DirectionalLight(0x5555ff, 1);
    backLight.position.set(-50, 0, -50);
    scene.add(backLight);

    // 3. EARTH & CLOUDS
    const earthGroup = new THREE.Group();
    scene.add(earthGroup);

    const earthGeo = new THREE.SphereGeometry(5, 64, 64);
    const earthMat = new THREE.MeshPhongMaterial({
        color: 0x1c6ba0,
        emissive: 0x001133,
        specular: 0x111111,
        shininess: 30,
    });
    const earth = new THREE.Mesh(earthGeo, earthMat);
    earthGroup.add(earth);
    objectsRef.current.earth = earth;

    const cloudGeo = new THREE.SphereGeometry(5.1, 64, 64);
    const cloudMat = new THREE.MeshPhongMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.4,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending
    });
    const clouds = new THREE.Mesh(cloudGeo, cloudMat);
    earthGroup.add(clouds);
    objectsRef.current.clouds = clouds;

    // 4. LAYER GROUPS
    const groups: Record<string, THREE.Group> = {
        lurra: new THREE.Group(), // Placeholder to avoid errors
        troposfera: new THREE.Group(),
        estratosfera: new THREE.Group(),
        mesosfera: new THREE.Group(),
        termosfera: new THREE.Group(),
        exosfera: new THREE.Group()
    };
    Object.entries(groups).forEach(([key, group]) => {
        group.visible = false;
        scene.add(group);
        layerGroupsRef.current[key] = group;
    });

    // 5. OBJECTS GENERATION (Helper function)
    const getVectorOnSphere = (radius: number) => {
        const phi = Math.acos(-1 + (2 * Math.random()));
        const theta = Math.sqrt(Math.PI * 500) * phi;
        const x = radius * Math.cos(theta) * Math.sin(phi);
        const y = radius * Math.sin(theta) * Math.sin(phi);
        const z = radius * Math.cos(phi);
        return new THREE.Vector3(x, y, z);
    };

    // Troposfera
    const planeGeo = new THREE.ConeGeometry(0.1, 0.4, 8);
    planeGeo.rotateX(Math.PI / 2);
    const planeMat = new THREE.MeshStandardMaterial({ color: 0xffcc00 });
    for(let i=0; i<8; i++) {
        const planePivot = new THREE.Group();
        const plane = new THREE.Mesh(planeGeo, planeMat);
        plane.position.x = 5.5; 
        const wing = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.8), planeMat);
        plane.add(wing);
        planePivot.add(plane);
        planePivot.rotation.set(Math.random()*Math.PI, Math.random()*Math.PI, 0);
        planePivot.userData = { speed: 0.01 + Math.random() * 0.02 };
        groups.troposfera.add(planePivot);
    }

    // Estratosfera
    const ozoneGeo = new THREE.SphereGeometry(6.5, 64, 64);
    const ozoneMat = new THREE.MeshPhongMaterial({ color: 0x8a2be2, transparent: true, opacity: 0.15, side: THREE.BackSide });
    const ozone = new THREE.Mesh(ozoneGeo, ozoneMat);
    groups.estratosfera.add(ozone);

    const balloonGeo = new THREE.SphereGeometry(0.2, 16, 16);
    const balloonMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
    const balloon = new THREE.Mesh(balloonGeo, balloonMat);
    balloon.position.set(0, 7, 0);
    groups.estratosfera.add(balloon);
    objectsRef.current.balloon = balloon;

    // Mesosfera
    const meteorGeo = new THREE.TetrahedronGeometry(0.15, 0);
    const meteorMat = new THREE.MeshBasicMaterial({ color: 0xff4500 });
    for(let i=0; i<20; i++){
        const meteor = new THREE.Mesh(meteorGeo, meteorMat);
        meteor.position.copy(getVectorOnSphere(9));
        meteor.userData = { velocity: new THREE.Vector3((Math.random()-0.5)*0.1, (Math.random()-0.5)*0.1, (Math.random()-0.5)*0.1) };
        groups.mesosfera.add(meteor);
        objectsRef.current.meteors.push(meteor);
    }

    // Termosfera
    const issGroup = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.5), new THREE.MeshStandardMaterial({color: 0xdddddd}));
    const panels = new THREE.Mesh(new THREE.BoxGeometry(1, 0.05, 0.3), new THREE.MeshStandardMaterial({color: 0x3366ff}));
    body.rotation.z = Math.PI / 2;
    issGroup.add(body);
    issGroup.add(panels);
    issGroup.position.x = 10.5;
    const issPivot = new THREE.Group();
    issPivot.add(issGroup);
    issPivot.rotation.z = 0.5;
    groups.termosfera.add(issPivot);
    objectsRef.current.issPivot = issPivot;

    const aurora = new THREE.Mesh(
        new THREE.TorusGeometry(10, 0.5, 16, 100),
        new THREE.MeshBasicMaterial({ color: 0x00ff00, transparent: true, opacity: 0.2 })
    );
    aurora.rotation.x = Math.PI / 2;
    aurora.scale.set(1, 0.2, 1);
    groups.termosfera.add(aurora);
    objectsRef.current.aurora = aurora;

    // Exosfera
    const satGeo = new THREE.BoxGeometry(0.2, 0.2, 0.2);
    const satMat = new THREE.MeshStandardMaterial({color: 0xaaaaaa});
    for(let i=0; i<15; i++){
        const satPivot = new THREE.Group();
        const sat = new THREE.Mesh(satGeo, satMat);
        sat.position.x = 14 + Math.random() * 4;
        satPivot.add(sat);
        satPivot.rotation.set(Math.random()*Math.PI, Math.random()*Math.PI, 0);
        satPivot.userData = { speed: 0.002 + Math.random() * 0.005, axis: new THREE.Vector3(Math.random(), Math.random(), Math.random()).normalize() };
        groups.exosfera.add(satPivot);
        objectsRef.current.sats.push(satPivot);
    }

    // Stars
    const starsGeo = new THREE.BufferGeometry();
    const starsCount = 3000;
    const posArray = new Float32Array(starsCount * 3);
    for(let i=0; i<starsCount*3; i++) posArray[i] = (Math.random() - 0.5) * 400;
    starsGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const stars = new THREE.Points(starsGeo, new THREE.PointsMaterial({size: 0.3, color: 0xffffff, transparent: true, opacity: 0.8}));
    scene.add(stars);

    // 6. ANIMATION LOOP
    const clock = new THREE.Clock();

    const animate = () => {
        animationRef.current = requestAnimationFrame(animate);
        const time = clock.getElapsedTime();
        
        if (objectsRef.current.earth) objectsRef.current.earth.rotation.y += 0.0005;
        if (objectsRef.current.clouds) {
            objectsRef.current.clouds.rotation.y += 0.0008;
            objectsRef.current.clouds.rotation.x = Math.sin(time * 0.05) * 0.05;
        }
        
        // Animate groups that exist
        if (layerGroupsRef.current['troposfera']) {
             layerGroupsRef.current['troposfera'].children.forEach(pivot => {
                 pivot.rotation.z += pivot.userData.speed || 0;
            });
        }

        if (objectsRef.current.balloon) objectsRef.current.balloon.position.y = 7 + Math.sin(time) * 0.2;

        objectsRef.current.meteors.forEach(m => {
            m.rotation.x += 0.1;
            m.rotation.y += 0.1;
            m.position.addScaledVector(m.userData.velocity, 0.2);
             if(m.position.distanceTo(new THREE.Vector3(0,0,0)) > 10 || m.position.distanceTo(new THREE.Vector3(0,0,0)) < 8) {
                 m.position.copy(getVectorOnSphere(9));
            }
        });

        if (objectsRef.current.issPivot) objectsRef.current.issPivot.rotation.y -= 0.005;
        if (objectsRef.current.aurora) {
            objectsRef.current.aurora.material.opacity = 0.1 + Math.sin(time) * 0.1;
            objectsRef.current.aurora.rotation.z += 0.002;
        }

        objectsRef.current.sats.forEach(s => {
            s.rotateOnAxis(s.userData.axis, s.userData.speed);
        });

        if (controlsRef.current) controlsRef.current.update();
        if (rendererRef.current && sceneRef.current && cameraRef.current) {
             rendererRef.current.render(sceneRef.current, cameraRef.current);
        }
    };

    animate();

    // Handle Resize
    const handleResize = () => {
        if (!mountRef.current || !cameraRef.current || !rendererRef.current) return;
        const w = mountRef.current.clientWidth;
        const h = mountRef.current.clientHeight;
        cameraRef.current.aspect = w / h;
        cameraRef.current.updateProjectionMatrix();
        rendererRef.current.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // --- CLEANUP ---
    return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationRef.current);
        
        if (rendererRef.current) {
            rendererRef.current.dispose();
            const domElement = rendererRef.current.domElement;
            if (domElement && domElement.parentNode) {
                domElement.parentNode.removeChild(domElement);
            }
            rendererRef.current = null;
        }
        
        // Prevent further access to scene objects
        objectsRef.current = { meteors: [], sats: [] };

        // Dispose all Geometries and Materials to prevent memory leaks
        if (sceneRef.current) {
             sceneRef.current.traverse((object) => {
                if (object instanceof THREE.Mesh) {
                    if (object.geometry) object.geometry.dispose();
                    if (object.material) {
                        if (Array.isArray(object.material)) {
                            object.material.forEach((m: any) => m.dispose());
                        } else {
                            object.material.dispose();
                        }
                    }
                }
            });
            sceneRef.current = null;
        }
    };
  }, []); // Dependency array empty = Run Once

  // --- UPDATE EFFECTS (Run when props change) ---
  
  // 1. Update Active Layer Visibility
  useEffect(() => {
      Object.keys(layerGroupsRef.current).forEach(key => {
          if (layerGroupsRef.current[key]) {
             layerGroupsRef.current[key].visible = key === activeLayer;
          }
      });
  }, [activeLayer]);

  // 2. Update Camera Distance smoothly
  useEffect(() => {
      if (cameraRef.current && camDist && !isNaN(camDist)) {
          const direction = cameraRef.current.position.clone().normalize();
          cameraRef.current.position.copy(direction.multiplyScalar(camDist));
      }
  }, [camDist]);

  return <div ref={mountRef} className="w-full h-full cursor-move" />;
});


// --- 2. MAIN WRAPPER COMPONENT (UI & Controller) ---
const Atmosphere3D: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<string>('lurra');
  const { t } = useLanguage();

  // Get current data from context
  const layerData = t.layers.data as Record<string, LayerInfo>;
  const info = layerData[activeLayer] || layerData['lurra'];
  
  // Extract camDist with fallback to prevent crashes
  const camDist = info.camDist || 20;

  return (
    <div className="relative w-full h-[600px] md:h-[700px] bg-black rounded-3xl overflow-hidden shadow-2xl border border-slate-700 group">
        
        {/* The 3D Scene - Does NOT re-render on language change */}
        <ThreeScene activeLayer={activeLayer} camDist={camDist} />

        {/* Overlay UI - Re-renders on language change */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none flex flex-col justify-between p-6">
            <div className="flex justify-between items-start">
                <div className="bg-black/40 backdrop-blur-md p-3 rounded-xl border border-white/10 rtl:order-last">
                   <h3 className="text-cyan-400 font-bold text-sm tracking-wider">{t.layers.simulation}</h3>
                   <p className="text-xs text-slate-400">{t.layers.controls}</p>
                </div>

                {/* Info Card */}
                <div className="pointer-events-auto w-80 bg-slate-900/90 backdrop-blur-xl p-6 rounded-2xl border-l-4 rtl:border-l-0 rtl:border-r-4 border-cyan-400 shadow-2xl transform transition-all duration-500 animate-fade-in">
                    <span className="bg-cyan-500 text-black text-xs font-extrabold px-2 py-1 rounded uppercase">{info.height}</span>
                    <h2 className="text-2xl font-bold text-white mt-2 mb-2">{info.title}</h2>
                    <p className="text-slate-300 text-sm leading-relaxed" dangerouslySetInnerHTML={{__html: info.desc}}></p>
                    <div className="mt-4 p-3 bg-white/5 rounded-lg border border-white/10">
                        <p className="text-cyan-300 text-xs italic">💡 {info.fact}</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div className="pointer-events-auto flex flex-wrap justify-center gap-2 md:gap-3 pb-2">
                {Object.keys(layerData).map((key) => (
                    <button
                        key={key}
                        onClick={() => setActiveLayer(key)}
                        className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 border backdrop-blur-sm ${
                            activeLayer === key 
                            ? 'bg-cyan-500 text-black border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.6)] scale-105' 
                            : 'bg-white/5 text-white border-white/20 hover:bg-white/10 hover:scale-105'
                        }`}
                    >
                        {layerData[key].title}
                    </button>
                ))}
            </div>
        </div>
    </div>
  );
};

export default Atmosphere3D;