"use client";

import React, { useMemo } from 'react';
import { ConvexProvider, ConvexReactClient } from "convex/react";

const ConvexClientProvider = ({ children, convexUrl }) => {
    const convex = useMemo(() => {
        if (!convexUrl) {
            return null;
        }
        return new ConvexReactClient(convexUrl);
    }, [convexUrl]);

    if (!convex) {
        return <>{children}</>;
    }

    return (
        <ConvexProvider client={convex}>
            {children}
        </ConvexProvider>
    );
};

export default ConvexClientProvider;