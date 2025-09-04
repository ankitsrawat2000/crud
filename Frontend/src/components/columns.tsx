import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "./ui/button"

export type okss = {
  id: number
  email: string
<<<<<<< HEAD
  gstr1sentdate: string
  gstr3bsentdate: string
  activeflag: boolean
  onDelete?: (row: okss) => void
=======
  email_sent_gst_r3b_date: string
  email_sent_gst_r1_date: string
  active_flag: number
  onDelete?: (row: okss) => void
  onEdit: (row: okss) => void
>>>>>>> 812bb71 (final commit)
}

export const columns: ColumnDef<okss>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "email", header: "Email" },
<<<<<<< HEAD
  { accessorKey: "gstr1sentdate", header: "GSTR1 Sent Date" },
  { accessorKey: "gstr3bsentdate", header: "GSTR3B Sent Date" },
  { accessorKey: "active_flag", header: "Active", 
    cell: ({ row }) => (row.original.activeflag ? "✅" : "❌") },
=======
  { accessorKey: "email_sent_gst_r3b_date", header: "GSTR3B Sent Date" },
  { accessorKey: "email_sent_gst_r1_date", header: "GSTR1 Sent Date" },
  {
    accessorKey: "active_flag", header: "Active",
    cell: ({ row }) => (row.original.active_flag === 1 ? "✅" : "❌")
  },
>>>>>>> 812bb71 (final commit)
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const record = row.original
      return (
<<<<<<< HEAD
        <Button
          variant="destructive"
          size="sm"
          onClick={() => record.onDelete?.(record)}
        >
          Delete
        </Button>
=======
        <div className="grid-cols-2 space-x-2">
          <Button size="sm" onClick={() => record.onEdit(record)}>Edit</Button>

          <Button
            variant="destructive"
            size="sm"
            onClick={() => record.onDelete?.(record)}
          >
            Delete
          </Button>
        </div>
>>>>>>> 812bb71 (final commit)
      )
    },
  },
]


export type fciall = {
  id: number
  email: string
  onDelete?: (row: fciall) => void
<<<<<<< HEAD
=======
  onEdit: (row: fciall) => void
>>>>>>> 812bb71 (final commit)
}

export const fciallColumns: ColumnDef<fciall>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "email", header: "Email" },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const record = row.original
      return (
<<<<<<< HEAD
        <Button
          variant="destructive"
          size="sm"
          onClick={() => record.onDelete?.(record)}
        >
          Delete
        </Button>
=======
        <div className="grid-cols-2 space-x-2">
          <Button size="sm" onClick={() => record.onEdit(record)}>Edit</Button>

          <Button
            variant="destructive"
            size="sm"
            onClick={() => record.onDelete?.(record)}
          >
            Delete
          </Button>
        </div>
>>>>>>> 812bb71 (final commit)
      )
    },
  },
]

export type fci = {
  id: number
<<<<<<< HEAD
  customerName: string
  companyName: string
=======
  customer_name: string
  company_name: string
>>>>>>> 812bb71 (final commit)
  location: string
  email: string
  mobile: string
  remark: string
  onDelete?: (row: fci) => void
<<<<<<< HEAD
=======
  onEdit: (row: fci) => void
>>>>>>> 812bb71 (final commit)
}

export const fciColumns: ColumnDef<fci>[] = [
  { accessorKey: "id", header: "ID" },
<<<<<<< HEAD
  { accessorKey: "customerName", header: "customerName" },
  { accessorKey: "companyName", header: "companyName" },
  { accessorKey: "location", header: "location" },
  { accessorKey: "email", header: "email"}, 
  { accessorKey: "mobile", header: "mobile"},
  { accessorKey: "remark", header: "remark"},
=======
  { accessorKey: "customer_name", header: "customerName" },
  { accessorKey: "company_name", header: "companyName" },
  { accessorKey: "location", header: "location" },
  { accessorKey: "email", header: "email" },
  { accessorKey: "mobile", header: "mobile" },
  { accessorKey: "remark", header: "remark" },
>>>>>>> 812bb71 (final commit)
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const record = row.original
      return (
<<<<<<< HEAD
        <Button
          variant="destructive"
          size="sm"
          onClick={() => record.onDelete?.(record)}
        >
          Delete
        </Button>
=======
        <div className="grid-cols-2 space-x-2">
          <Button size="sm" onClick={() => record.onEdit(record)}>Edit</Button>

          <Button
            variant="destructive"
            size="sm"
            onClick={() => record.onDelete?.(record)}
          >
            Delete
          </Button>
        </div>
>>>>>>> 812bb71 (final commit)
      )
    },
  },
]
<<<<<<< HEAD
=======

>>>>>>> 812bb71 (final commit)
