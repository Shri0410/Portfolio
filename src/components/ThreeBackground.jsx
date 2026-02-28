import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function StarField() {
    const ref = useRef(null);

    const sphere = useMemo(() => {
        const positions = new Float32Array(5000 * 3);
        for (let i = 0; i < 5000; i++) {
            const r = 2;
            const theta = 2 * Math.PI * Math.random();
            const phi = Math.acos(2 * Math.random() - 1);
            positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = r * Math.cos(phi);
        }
        return positions;
    }, []);

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 15;
            ref.current.rotation.y -= delta / 20;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    color="#00ff88"
                    size={0.005}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={0.4}
                />
            </Points>
        </group>
    );
}

function FloatingShapes() {
    return (
        <>
            <Float speed={2} rotationIntensity={1} floatIntensity={2}>
                <Sphere args={[1, 32, 32]} position={[-3, 2, -5]}>
                    <MeshDistortMaterial
                        color="#00ff88"
                        speed={3}
                        distort={0.4}
                        radius={1}
                        opacity={0.1}
                        transparent
                    />
                </Sphere>
            </Float>
            <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
                <Sphere args={[1.5, 32, 32]} position={[4, -2, -8]}>
                    <MeshDistortMaterial
                        color="#3b82f6"
                        speed={2}
                        distort={0.3}
                        radius={1}
                        opacity={0.05}
                        transparent
                    />
                </Sphere>
            </Float>
        </>
    );
}

export default function ThreeBackground() {
    return (
        <div className="fixed inset-0 -z-10 bg-[#050505]">
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 via-transparent to-blue-500/5 pointer-events-none" />

            <Canvas camera={{ position: [0, 0, 1] }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />
                <StarField />
                <FloatingShapes />
            </Canvas>
        </div>
    );
}
