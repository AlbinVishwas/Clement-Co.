"use client";

import React, { Suspense } from "react";
import { WatchViewer } from "./WatchViewer";

interface ViewerContainerProps {
    modelUrl?: string;
}

export function ViewerContainer({ modelUrl }: ViewerContainerProps) {
    return (
        <div className="w-full h-[400px] lg:h-[500px] relative">
            <Suspense
                fallback={
                    <div className="w-full h-full flex items-center justify-center bg-secondary-slate/20 rounded-lg animate-pulse">
                        <span className="text-secondary-silver text-sm uppercase tracking-widest">
                            Loading 3D Model...
                        </span>
                    </div>
                }
            >
                <WatchViewer modelUrl={modelUrl} />
            </Suspense>
        </div>
    );
}
