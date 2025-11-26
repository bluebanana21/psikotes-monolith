import { div, h2 } from "framer-motion/client";
import React from "react";

type Column<T> = {
    header: string;
    accessor?: keyof T;
    render?: (row: T, index: number) => React.ReactNode;
    isAction?:boolean
};

type TableProps<T> = {
    title?: string;
    data: T[];
    columns: Column<T>[];
    searchable?: boolean;
    onSearch: (value: string) => void;
    actions?: React.ReactNode;
    rowActions?: (row: T,index: number) => React.ReactNode;
};

const TableData = <T extends Object>({
    title,
    data,
    columns,
    searchable = false,
    onSearch,
    actions,
    rowActions,
}: TableProps<T>) => {
    return (
        <div className="h-full flex flex-col gap-2 p-2">
            {title && <h2 className="text-lg font-bold">{title}</h2>}

            <div className="flex items-center gap-3 mb-2">
                {searchable && (
                    <input 
                    type="text" 
                    placeholder="Search" 
                    className="input input-bordered w-full max-w-xs"
                    onChange={(e) => onSearch?.(e.target.value)} 
                    />
                )}
                {actions}
            </div>

            <div className="card card-border h-auto bg-base-100 shadow-md w-full">
        <div className="card-body p-0">
          <div className="overflow-x-auto">
            <table className="table">
              {/* head */}
              <thead>
                <tr>
                    {columns.map((col, idx) => (
                        <th key={idx}>{col.header}</th>
                    ))}
                    {rowActions && <th>Action</th>}
                </tr>
              </thead>
              <tbody>
                {data.length === 0 ? (
                    <tr>
                        <td colSpan={columns.length} className="text-center py-4 text-sm opacity-70">
                            Tidak
                        </td>
                    </tr>
                ) : (
                  data.map((row, idx) => (
                    <tr key={idx} className="hover:bg-base-100">
                        {columns.map((col, i) => (
                            <td key={i}>
                                {col.render ? col.render(row, idx) : (row[col.accessor!] as any)}
                            </td>
                        ))}

                        {rowActions && (
                          <td className="flex gap-2">
                            {rowActions(row, idx)}
                          </td>
                        )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
    );
};

export default TableData;