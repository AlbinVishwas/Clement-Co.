"use client";

import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
// @ts-ignore
import { OrbitControls, useGLTF, Stage, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

interface WatchViewerProps {
    modelUrl?: string;
    autoRotate?: boolean;
}

function Model({ url, autoRotate }: { url: string; autoRotate?: boolean }) {
    const { scene } = useGLTF(url);
    const ref = useRef<THREE.Group>(null);

    useFrame((state: any) => {
        if (autoRotate && ref.current) {
            ref.current.rotation.y += 0.005;
        }
    });

    return <primitive object={scene} ref={ref} />;
}

export function WatchViewer({ modelUrl, autoRotate = true }: WatchViewerProps) {
    // Fallback model if none provided (e.g., a simple box or a public sample)
    // For now, we'll use a placeholder URL or handle null
    const finalModelUrl = modelUrl || "https://vazxmixjsiawhamofees.supabase.co/storage/v1/object/public/models/watch-round/model.gltf"; // Example public model

    return (
        <div className="w-full h-full min-h-[400px] relative bg-gradient-to-b from-primary-navy to-secondary-charcoal/50 rounded-lg overflow-hidden">
            <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 4], fov: 50 }}>
                <Suspense fallback={null}>
                    <Stage environment="city" intensity={0.6} shadows={false}>
                        <Model url={finalModelUrl} autoRotate={autoRotate} />
                    </Stage>
                    <Environment preset="city" />
                    <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
                </Suspense>
                <OrbitControls
                    makeDefault
                    minPolarAngle={0}
                    maxPolarAngle={Math.PI / 1.8} // Prevent looking under the watch
                    enableZoom={false}
                    enablePan={false}
                />
            </Canvas>

            <div className="absolute bottom-4 right-4 pointer-events-none">
                <span className="text-xs text-secondary-silver/50 uppercase tracking-widest">
                    Interactive 3D View
                </span>
            </div>
        </div>
    );
}

// Preload the default model to avoid layout shift
useGLTF.preload("https://vazxmixjsiawhamofees.supabase.co/storage/v1/object/public/models/watch-round/model.gltf");
