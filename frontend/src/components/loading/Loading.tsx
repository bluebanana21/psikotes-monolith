import React from "react";
import { useLoading } from "@/context/LoadingContext";

export default function Loading(){
    const {isLoading} = useLoading();
    if (!isLoading) return null;
    return (
        <div className="fixel inset-o z-50 flex items center justify-center bg-/black/40">
            <span className="loading loading-dots loading-lg text-primary"/>
        </div>
    )
}