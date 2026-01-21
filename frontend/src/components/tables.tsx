import React, { useState, useEffect, useRef } from "react";
import * as XLSX from "xlsx";
import { IoSearchOutline } from "react-icons/io5";
import type {
  clientType,
  positionType,
  responseType,
  userType,
} from "@/interfaces/interfaces";

type Column<T> = {
  header: string;
  accessor?: keyof T;
  render?: (row: T, index: number) => React.ReactNode;
  isAction?: boolean;
};

type TableProps<T> = {
  title?: string;
  data: T[];
  columns: Column<T>[];
  searchable?: boolean;
  onSearch: (value: string) => void;
  actions?: React.ReactNode;
  rowActions?: (row: T, index: number) => React.ReactNode;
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
  const [userResponse, setUserResponse] = useState<responseType>();
  const [searchQuery, setSearchQuery] = useState("");
  const wsRef = useRef<WebSocket | null>(null);

  const handleExport = () => {
    var wb = XLSX.utils.book_new(),
      ws = XLSX.utils.json_to_sheet(filteredUserArray);

    XLSX.utils.book_append_sheet(wb, ws, "MySheet1");

    XLSX.writeFile(wb, "user-data.xlsx");
  };

  const filteredUserArray = userArray?.filter((user: userType) => {
    if (!searchQuery) {
      return true;
    }

    const query = searchQuery.toLowerCase();

    return (
      user.name?.toLowerCase().includes(query) ||
      user.email?.toLowerCase().includes(query) ||
      user.role?.toLowerCase().includes(query) ||
      user.DoB?.toLowerCase().includes(query) ||
      user.status?.toLowerCase().includes(query)
    );
  });

  var userArray: any = userResponse?.data?.map((user: userType) => ({
    ...user,
    DoB: user.DoB ? new Date(user.DoB).toLocaleDateString("CA-en") : user.DoB,
  }));
  return (
    <div className="h-full flex flex-col gap-2 p-2">
      {title && <h2 className="text-lg font-bold">{title}</h2>}

      <div className="flex items-center gap-3 mb-2">
        {searchable && (
          <>
            <input
              type="text"
              placeholder="Search"
              className="input input-bordered w-full max-w-xs rounded-full"
              onChange={(e) => onSearch?.(e.target.value)}
            />

            <button
              type="button"
              className="flex bg-primary/70 text-white rounded-full w-10 h-10 items-center justify-center"
            >
              <IoSearchOutline className="w-5 h-5 " />
            </button>
          </>
        )}

        <button
          className="btn btn-outline rounded-full btn-sm btn-info ml-auto"
          onClick={handleExport}
        >
          Export to Excel <img width="20" height="20" src="https://img.icons8.com/ultraviolet/40/ms-excel.png" alt="ms-excel"/>
        </button>
        {actions}
      </div>

      <div className="card card-border h-auto bg-base-100 rounded-2xl shadow-md w-full">
        <div className="card-body p-0">
          <div className="overflow-x-auto">
            <table className="table">
              {/* head */}
              <thead>
                <tr>
                  {columns.map((col, idx) => (
                    <th key={idx}>{col.header}</th>
                  ))}
                  {rowActions && <th></th>}
                </tr>
              </thead>
              <tbody>
                {data.length === 0 ? (
                  <tr>
                    <td
                      colSpan={columns.length}
                      className="text-center py-4 text-sm opacity-70"
                    >
                      No data found
                    </td>
                  </tr>
                ) : (
                  data.map((row, idx) => (
                    <tr key={idx} className="">
                      {columns.map((col, i) => (
                        <td key={i}>
                          {col.render
                            ? col.render(row, idx)
                            : (row[col.accessor!] as any)}
                        </td>
                      ))}

                      {rowActions && (
                        <td className="flex justify-end gap-2">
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
