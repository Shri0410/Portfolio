import { useState, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, useGLTF, PresentationControls, Environment, ContactShadows } from '@react-three/drei';
import { motion } from 'motion/react';
import { Upload, Box, Maximize2, RotateCcw } from 'lucide-react';

function Model({ url }) {
    const { scene } = useGLTF(url);
    return <primitive object={scene} />;
}

export default function Project3DViewer() {
    const [modelUrl, setModelUrl] = useState(null);
    const fileInputRef = useRef(null);

    const handleFileUpload = (event) => {
        const file = event.target.files?.[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setModelUrl(url);
        }
    };

    return (
        <section id="showcase" className="section-padding">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Project Showcase</h2>
                    <p className="text-gray-500">Upload and interact with your 3D project models (GLB/GLTF).</p>
                </div>

                <div className="grid lg:grid-cols-3 gap-10 lg:gap-8">
                    <div className="lg:col-span-2 aspect-square md:aspect-video glass rounded-3xl overflow-hidden relative group" data-lenis-prevent>
                        {modelUrl ? (
                            <Canvas shadows camera={{ position: [0, 0, 4], fov: 50 }} dpr={[1, 2]}>
                                <Suspense fallback={null}>
                                    <Stage environment="city" intensity={0.6} adjustCamera={true}>
                                        <Model url={modelUrl} />
                                    </Stage>
                                </Suspense>
                                <OrbitControls makeDefault autoRotate autoRotateSpeed={0.5} enableDamping />
                                <ContactShadows opacity={0.4} scale={10} blur={2} far={4.5} />
                            </Canvas>
                        ) : (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 gap-4">
                                <Box size={64} className="opacity-20" />
                                <p>No model loaded. Upload a .glb or .gltf file.</p>
                                <button
                                    onClick={() => fileInputRef.current?.click()}
                                    className="px-6 py-2 bg-accent text-black rounded-full font-bold hover:bg-accent-dark transition-all"
                                >
                                    Select File
                                </button>
                            </div>
                        )}

                        {modelUrl && (
                            <div className="absolute bottom-6 right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={() => setModelUrl(null)}
                                    className="p-3 glass rounded-full hover:text-red-500 transition-colors"
                                    title="Reset"
                                >
                                    <RotateCcw size={20} />
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="space-y-6">
                        <div className="glass p-8 rounded-3xl">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <Upload className="text-accent" /> Interactive Viewer
                            </h3>
                            <p className="text-gray-400 text-sm mb-6">
                                This interactive viewer allows you to showcase your 3D assets directly in the browser.
                                Users can rotate, zoom, and pan to see every detail of your work.
                            </p>

                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileUpload}
                                accept=".glb,.gltf"
                                className="hidden"
                            />

                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className="w-full flex items-center justify-center gap-2 py-4 border-2 border-dashed border-white/10 rounded-2xl hover:border-accent/50 hover:bg-accent/5 transition-all text-gray-400 hover:text-accent"
                            >
                                <Upload size={20} />
                                <span>Upload 3D Model</span>
                            </button>
                        </div>

                        <div className="glass p-8 rounded-3xl">
                            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">Controls</h4>
                            <ul className="space-y-3 text-sm text-gray-400">
                                <li className="flex items-center justify-between">
                                    <span>Rotate</span>
                                    <span className="text-gray-600">Left Click + Drag</span>
                                </li>
                                <li className="flex items-center justify-between">
                                    <span>Zoom</span>
                                    <span className="text-gray-600">Scroll Wheel</span>
                                </li>
                                <li className="flex items-center justify-between">
                                    <span>Pan</span>
                                    <span className="text-gray-600">Right Click + Drag</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
