import React from "react";

export const TechSpecs = () => {
    const specs = [
        { label: "Reference", value: "CC-900-PT-EM" },
        { label: "Movement", value: "Caliber CC-900 Automatic" },
        { label: "Power Reserve", value: "72 Hours" },
        { label: "Case Material", value: "Platinum 950" },
        { label: "Case Diameter", value: "42mm" },
        { label: "Case Thickness", value: "11.5mm" },
        { label: "Dial", value: "Navy Blue Sunburst" },
        { label: "Gemstones", value: "48 Baguette-cut Emeralds (~3.5 cts)" },
        { label: "Water Resistance", value: "50 Meters (5 ATM)" },
        { label: "Strap", value: "Hand-stitched Alligator Leather" },
        { label: "Clasp", value: "Platinum Folding Buckle" },
    ];

    return (
        <div className="border-t border-secondary-silver/10 pt-12">
            <h3 className="mb-8 font-serif text-2xl text-primary-white">Technical Specifications</h3>
            <div className="grid grid-cols-1 gap-x-12 gap-y-4 md:grid-cols-2">
                {specs.map((spec, index) => (
                    <div key={index} className="flex justify-between border-b border-secondary-silver/5 py-3">
                        <span className="font-sans text-sm font-medium text-secondary-silver/60 uppercase tracking-wider">
                            {spec.label}
                        </span>
                        <span className="font-sans text-sm text-primary-white">
                            {spec.value}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};
