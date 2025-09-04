import { useEffect, useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { DataTable } from "../components/data-table";
import { fciallColumns } from "../components/columns";
import type { fciall } from "../components/columns";
import { CSVLink } from "react-csv";
import { useNavigate } from "react-router-dom";
import Papa from "papaparse";
import api from "../config/api";

export default function Fcitable() {
  const [rows, setRows] = useState<fciall[]>([]);
  const [email, setEmail] = useState<string>("");
  const [editRow, setEditRow] = useState<fciall | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isInsertOpen, setIsInsertOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null); // for CSV

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
    }
  }, []);

  useEffect(() => {
    api
      .get<fciall[]>(
        "/db/data?sheet=2"
      )
      .then((response) => setRows(response.data))
      .catch(console.error);
  }, []);

  function insertRow() {
    api
      .post<fciall>(
        "/db/insert/data?sheet=2",
        { row: { email } }
      )
      .then((response) => {
        setRows((prev) => [...prev, response.data]);
        setEmail("");
        setIsInsertOpen(false);
      });
  }

  function cancelInsert() {
    setIsInsertOpen(false);
    setEmail("");
  }

  function deleteRow(row: fciall) {
    api
      .delete(
        `/db/delete/data/${row.id}?sheet=2`
      )
      .then(() => {
        setRows((prev) => prev.filter((r) => r.id !== row.id));
      });
  }

  function handleEdit(row: fciall) {
    setEditRow(row);
    setEmail(row.email);
    setIsEditOpen(true);
  }

  function updateRow() {
    if (!editRow) return;

    api
      .put<fciall>(
        `/db/update/data/${editRow.id}?sheet=2`,
        { row: { email } }
      )
      .then((response) => {
        const updatedRow = response.data;
        setRows((prev) =>
          prev.map((r) => (r.id === updatedRow.id ? updatedRow : r))
        );
        setIsEditOpen(false);
        setEditRow(null);
        setEmail("");
      });
  }

  function cancelEdit() {
    setIsEditOpen(false);
    setEditRow(null);
    setEmail("");
  }

  // --- CSV Import ---
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleCsvImport = () => {
    if (!selectedFile) return;

    Papa.parse<fciall>(selectedFile, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        api
          .post(
            "/db/import?sheet=2",
            { rows: result.data },

          )
          .then((res) => {
            setRows((prev) => [...prev, ...(res.data.rows as fciall[])]);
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
      <div className="w-full max-w-5xl mx-auto bg-white rounded-2xl shadow-sm border p-6">
        <div className="flex justify-between">
          <h2 className="text-xl font-semibold mb-4">Client Emails</h2>
          <div className="flex space-x-2">
            <input
              type="file"
              accept=".csv"
              onChange={handleFileSelect}
              className="border rounded px-2 py-2"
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
          columns={fciallColumns}
          data={rows.map((row) => ({
            ...row,
            onDelete: deleteRow,
            onEdit: handleEdit,
          }))}
        />
      </div>

      {/* Insert Modal */}
      {isInsertOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
            <h3 className="text-lg font-medium mb-4">Add New Record</h3>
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
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="ghost" onClick={cancelInsert}>
                Cancel
              </Button>
              <Button onClick={insertRow}>Save</Button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {isEditOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
            <h3 className="text-lg font-medium mb-4">Edit Record</h3>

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
