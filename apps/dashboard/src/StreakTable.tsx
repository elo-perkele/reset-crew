import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";
import type { Streak } from "@reset-crew/shared";

const columns: ColumnDef<Streak>[] = [
  {
    accessorKey: "user",
    header: "Crew",
  },
  {
    accessorKey: "days",
    header: "Current streak",
    cell: ({ getValue }) => {
      const days = getValue<number>();
      return days === 1 ? "1 day" : `${days} days`;
    },
  },
];

export function StreakTable({ streaks }: { streaks: Streak[] }) {
  const table = useReactTable({
    data: streaks,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <table className="streak-table">
      <thead>
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th key={header.id}>
                {flexRender(
                  header.column.columnDef.header,
                  header.getContext(),
                )}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id}>
            {row.getVisibleCells().map((cell) => (
              <td key={cell.id}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
