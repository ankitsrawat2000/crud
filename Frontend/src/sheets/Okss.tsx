import { useEffect, useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { DataTable } from "../components/data-table";
import { columns } from "../components/columns";
import type { okss } from "../components/columns";
import { CSVLink } from "react-csv";
import { useNavigate } from "react-router-dom";
import Papa from "papaparse";
import api from "../config/api";

export default function Okss() {
  const [rows, setRows] = useState<okss[]>([]);
  const [email, setEmail] = useState<string>("");
  const [gstr1sentdate, setGstr1sentdate] = useState<string>("");
  const [gstr3bsentdate, setGstr3bsentdate] = useState<string>("");
  const [activeflag, setActiveflag] = useState<number>(0);
  const [editRow, setEditRow] = useState<okss | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isInsertOpen, setIsInsertOpen] = useState(false);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
    }
  }, []);

  useEffect(() => {
    api
      .get<okss[]>("/db/data?sheet=3")
      .then((response) => {
        setRows(response.data);
      })
      .catch((err) => console.log(err));
  }, []);

  function insertRow() {
    api
      .post<okss>(
        "/db/insert/data?sheet=3",
        {
          row: {
            email,
            email_sent_gst_r1_date: gstr1sentdate || null,
            email_sent_gst_r3b_date: gstr3bsentdate || null,
            active_flag: activeflag ? 1 : 0,
          },
        },
      )
      .then((response) => {
        setRows((prev) => [...prev, response.data]);
        setEmail("");
        setGstr1sentdate("");
        setGstr3bsentdate("");
        setActiveflag(0);
        setIsInsertOpen(false);
      });
  }

  function cancelInsert() {
    setIsInsertOpen(false);
    setEmail("");
    setGstr1sentdate("");
    setGstr3bsentdate("");
    setActiveflag(0);
  }

  function deleteRow(row: okss) {
    api
      .delete(
        `/db/delete/data/${row.id}?sheet=3`
      )
      .then(() => {
        setRows((prev) => prev.filter((r) => r.id !== row.id));
      });
  }

  function handleEdit(row: okss) {
    setEditRow(row);
    setEmail(row.email);
    setGstr1sentdate(row.email_sent_gst_r1_date || "");
    setGstr3bsentdate(row.email_sent_gst_r3b_date || "");
    setActiveflag(row.active_flag);
    setIsEditOpen(true);
  }

  function updateRow() {
    if (!editRow) return;

    api
      .put<okss>(
        `/db/update/data/${editRow.id}?sheet=3`,
        {
          row: {
            email,
            email_sent_gst_r1_date: gstr1sentdate || null,
            email_sent_gst_r3b_date: gstr3bsentdate || null,
            active_flag: activeflag ? 1 : 0,
          },
        },
      )
      .then((response) => {
        const updatedRow = response.data;
        setRows((prev) =>
          prev.map((r) => (r.id === updatedRow.id ? updatedRow : r))
        );
        setIsEditOpen(false);
        setEditRow(null);
        setEmail("");
        setGstr1sentdate("");
        setGstr3bsentdate("");
        setActiveflag(0);
      });
  }

  function cancelEdit() {
    setIsEditOpen(false);
    setEditRow(null);
    setEmail("");
    setGstr1sentdate("");
    setGstr3bsentdate("");
    setActiveflag(0);
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleCsvImport = () => {
    if (!selectedFile) return;

    Papa.parse<okss>(selectedFile, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        api
          .post(
            "/db/import?sheet=3",
            { rows: result.data },
          )
          .then((res) => {
            setRows((prev) => [...prev, ...(res.data.rows as okss[])]);
            setSelectedFile(null);
          })
          .catch(console.error);
      },
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="flex flex-col gap-8 p-6 bg-gray-50 min-h-screen">
      <div className="w-full max-w-6xl mx-auto bg-white rounded-2xl shadow-sm border p-6">
        <div className="flex justify-between">
          <h2 className="text-xl font-semibold mb-4">OKSS Records</h2>
          <div className="flex space-x-2">
            <input
              type="file"
              accept=".csv"
              onChange={handleFileSelect}
              className="border rounded px-2 py-1"
            />
            <Button onClick={handleCsvImport} disabled={!selectedFile}>
              Import CSV
            </Button>

            <Button onClick={() => setIsInsertOpen(true)}>+ Add New Record</Button>
            <Button>
              <CSVLink data={rows}>Download CSV</CSVLink>
            </Button>
            <Button variant="destructive" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>

        <DataTable
          columns={columns}
          data={rows.map((row) => ({
            ...row,
            onDelete: deleteRow,
            onEdit: handleEdit,
          }))}
        />
      </div>

      {isInsertOpen && (<div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
        <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
          <h3 className="text-lg font-medium mb-4">Add New Record</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <Input
                type="text"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                GSTR1 Sent Date
              </label>
              <Input
                type="text"
                onChange={(e) => setGstr1sentdate(e.target.value)}
                value={gstr1sentdate}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                GSTR3B Sent Date
              </label>
              <Input
                type="text"
                onChange={(e) => setGstr3bsentdate(e.target.value)}
                value={gstr3bsentdate}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <div className="flex items-center gap-2 border rounded-lg px-3 py-2">
                <input
                  type="checkbox"
                  checked={!!activeflag}
                  onChange={(e) => setActiveflag(e.target.checked ? 1 : 0)}
                  className="h-4 w-4"
                />
                <span className="text-sm font-medium">Active</span>
              </div>
            </div>

          </div>

          <div className="flex justify-end gap-2 mt-6">
            <Button variant="ghost" onClick={cancelInsert}>Cancel</Button>
            <Button onClick={insertRow}>Save</Button>
          </div>
        </div>
      </div>)}





      {isEditOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
            <h3 className="text-lg font-medium mb-4">Edit Record</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <Input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  GSTR1 Sent Date
                </label>
                <Input
                  type="text"
                  value={gstr1sentdate}
                  onChange={(e) => setGstr1sentdate(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  GSTR3B Sent Date
                </label>
                <Input
                  type="text"
                  value={gstr3bsentdate}
                  onChange={(e) => setGstr3bsentdate(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <div className="flex items-center gap-2 border rounded-lg px-3 py-2">
                  <input
                    type="checkbox"
                    checked={!!activeflag}
                    onChange={(e) => setActiveflag(e.target.checked ? 1 : 0)}
                    className="h-4 w-4"
                  />
                  <span className="text-sm font-medium">Active</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <Button variant="ghost" onClick={cancelEdit}>
                Cancel
              </Button>
              <Button onClick={updateRow}>Save</Button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
