import { useEffect, useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { DataTable } from "../components/data-table";
import { fciColumns } from "../components/columns";
import type { fci } from "../components/columns";
import { CSVLink } from "react-csv";
import { useNavigate } from "react-router-dom"
import Papa from "papaparse";
import api from "../config/api";

export default function Fci() {
  const [rows, setRows] = useState<fci[]>([]);
  const [email, setEmail] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [companyName, setCompanyName] = useState<string>("");
  const [location, setLocation] = useState<string>("");
  const [mobile, setMobile] = useState<string>("");
  const [remark, setRemark] = useState<string>("");
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editRow, setEditRow] = useState<fci | null>(null);
  const [isInsertOpen, setIsInsertOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null); // NEW

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
    }
  }, []);


  useEffect(() => {
    api
      .get<fci[]>(
        "/db/data?sheet=1"
      )
      .then((response) => {
        setRows(response.data);
      })
      .catch((err) => console.log(err));
  }, []);

  function insertRow() {
    api
      .post(
        "/db/insert/data?sheet=1",
        {
          row: {
            customer_name: customerName,
            company_name: companyName,
            location,
            email,
            mobile,
            remark
          },
        },
      )
      .then((response) => {
        setRows((prev) => [...prev, response.data]);
        setEmail("");
        setCompanyName("");
        setCustomerName("");
        setLocation("");
        setMobile("");
        setRemark("");
        setIsInsertOpen(false); // close modal after inserting
      });
  }

  function cancelInsert() {
    setIsInsertOpen(false);
    setEmail("");
    setCompanyName("");
    setCustomerName("");
    setLocation("");
    setMobile("");
    setRemark("");
  }


  function deleteRow(row: fci) {
    api
      .delete(
        `/db/delete/data/${row.id}?sheet=1`,
      )
      .then(() => {
        setRows((prev) => prev.filter((r) => r.id !== row.id));
      });
  }

  function handleEdit(row: fci) {
    setEditRow(row);
    setCustomerName(row.customer_name);
    setCompanyName(row.company_name);
    setEmail(row.email);
    setMobile(row.mobile);
    setLocation(row.location);
    setRemark(row.remark);
    setIsEditOpen(true);
  }
  function cancelRow() {
    setIsEditOpen(false);
    setEditRow(null);
    setEmail("");
    setCompanyName("");
    setCustomerName("");
    setLocation("");
    setMobile("");
    setRemark("");
  }

  function updateRow() {
    if (!editRow) return;

    api
      .put(
        `/db/update/data/${editRow.id}?sheet=1`,
        {
          row: {
            customer_name: customerName,
            company_name: companyName,
            location,
            email,
            mobile,
            remark,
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
        setCompanyName("");
        setCustomerName("");
        setLocation("");
        setMobile("");
        setRemark("");
      });
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleCsvImport = () => {
    if (!selectedFile) return;

    Papa.parse<fci>(selectedFile, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        api.post(
          "/db/import?sheet=1",
          { rows: result.data }
        ).then((res) => {
          setRows((prev) => [...prev, ...(res.data.rows as fci[])]);
          setSelectedFile(null);
        }).catch(console.error);
      },
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (

    <div className="flex flex-col gap-8 p-6 bg-gray-50 min-h-screen">
      <div className="w-full max-w-6xld mx-auto bg-white rounded-2xl shadow-sm border p-6">
        <div className="flex justify-between">
          <h2 className="text-xl font-semibold mb-4">fci Records</h2>
          <div className="flex space-x-2">
            <input
              type="file"
              accept=".csv"
              onChange={handleFileSelect}
              className="border rounded px-2 py-2"
            />

            <Button
              onClick={handleCsvImport}
              disabled={!selectedFile}  // disable if no file selected
            >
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
          columns={fciColumns}
          data={rows.map((row) => ({
            ...row,
            onDelete: deleteRow,
            onEdit: handleEdit,
          }))}
        />
      </div>

      {isInsertOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
            <h3 className="text-lg font-medium mb-4">Add New Record</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Customer Name
                </label>
                <Input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company Name
                </label>
                <Input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                />
              </div>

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
                  Mobile
                </label>
                <Input
                  type="text"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location
                </label>
                <Input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Remark
                </label>
                <Input
                  type="text"
                  value={remark}
                  onChange={(e) => setRemark(e.target.value)}
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <Button variant="ghost" onClick={cancelInsert}>Cancel</Button>
              <Button onClick={insertRow}>Save</Button>
            </div>
          </div>
        </div>
      )}


{isEditOpen && (
  <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
    <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
      <h3 className="text-lg font-medium mb-4">Edit Record</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Customer Name
          </label>
          <Input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Company Name
          </label>
          <Input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
        </div>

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
            Mobile
          </label>
          <Input
            type="text"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Location
          </label>
          <Input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Remark
          </label>
          <Input
            type="text"
            value={remark}
            onChange={(e) => setRemark(e.target.value)}
          />
        </div>
      </div>

      <div className="flex justify-end gap-2 mt-6">
        <Button variant="ghost" onClick={cancelRow}>Cancel</Button>
        <Button onClick={updateRow}>Save</Button>
      </div>
    </div>
  </div>
)}


    </div>

  );
}
