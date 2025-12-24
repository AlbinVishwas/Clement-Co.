import React from "react";

interface SpecItem {
    label: string;
    value: string;
}

interface SpecTableProps {
    specs: SpecItem[];
}

export function SpecTable({ specs }: SpecTableProps) {
    return (
        <div className="border-t border-secondary-slate">
            <dl className="divide-y divide-secondary-slate">
                {specs.map((spec, index) => (
                    <div key={index} className="grid grid-cols-3 gap-4 py-4">
                        <dt className="text-sm font-serif text-secondary-silver">{spec.label}</dt>
                        <dd className="col-span-2 text-sm font-sans text-primary-white">{spec.value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}
