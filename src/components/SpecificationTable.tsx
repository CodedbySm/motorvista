import React from "react";
import type { SpecRow } from "@/data/types";

export function SpecificationTable({
  title,
  rows,
}: {
  title: string;
  rows: SpecRow[];
}) {
  return (
    <div className="space-y-3">
      <h2 className="font-display text-xl font-bold text-[#F4FAFF]">{title}</h2>
      <div className="mv-table-wrapper">
        <table className="mv-spec-table text-left text-sm">
          <thead>
            <tr className="border-b border-white/12 text-xs font-semibold tracking-wider text-[#67DCEB] uppercase">
              <th scope="col" className="px-4 py-3 sm:w-56">
                Specification
              </th>
              <th scope="col" className="px-4 py-3">
                Verified Manufacturer / Technical Detail
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.label}
                className="border-b border-white/8 last:border-b-0"
              >
                <th
                  scope="row"
                  className="px-4 py-3 font-medium text-[#A5B8C8] align-top"
                >
                  {row.label}
                </th>
                <td className="px-4 py-3 text-[#F4FAFF]">
                  <span>{row.value}</span>
                  {row.note ? (
                    <span className="mt-1 block text-xs text-[#A5B8C8]">
                      {row.note}
                    </span>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
