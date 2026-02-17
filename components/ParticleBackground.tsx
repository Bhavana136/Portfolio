"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

function Stars(props: any) {
    const ref = useRef<any>(null);
    const sphere = useMemo(() => {
        // Generate random points in a sphere
        const points = random.inSphere(new Float32Array(5000), { radius: 1.5 });
        // Verify valid numbers (no NaN)
        for (let i = 0; i < points.length; i++) {
            if (isNaN(points[i])) points[i] = 0;
        }
        return points;
    }, []);

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 15;
            ref.current.rotation.y -= delta / 20;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#F59E0B"
                    size={0.002}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={0.8}
                />
            </Points>
        </group>
    );
}

const ParticleBackground = () => {
    return (
        <div className="fixed top-0 left-0 w-full h-full -z-10 bg-primary">
            {/* Subtle Gradient Overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary via-primary to-secondary opacity-90 z-0" />
            <Canvas camera={{ position: [0, 0, 1] }}>
                <Stars />
            </Canvas>
        </div>
    );
};

export default ParticleBackground;
