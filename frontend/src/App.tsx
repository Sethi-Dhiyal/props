import { useEffect, useState } from "react";
import UserList from "./components/UserList";
import { User } from "./types/User";

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState<string>("");
  const [view, setView] = useState<"card" | "table" | "">(""); // No view by default

  useEffect(() => {
    if (!view) return; // don't fetch until view is selected

    const fetchUsers = async () => {
      
      try {
        const res = await fetch("http://localhost:4001/api/users");
        if (!res.ok) throw new Error("Failed to fetch users");
        const data = await res.json();
        console.log("data:",data);
        setUsers(data);
      } catch (err: any) {
        setError(err.message || "Unknown error");
      }
    };

    fetchUsers();
  }, [view]);

  return (
    <div className="min-h-screen px-6 py-10 bg-gradient-to-br from-gray-100 via-white to-gray-100 font-sans">
      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-6 rounded-lg shadow-lg inline-block">
          User Management Dashboard
        </h1>
        <p className="text-gray-600 mt-3 text-lg">
          Easily view and manage your users
        </p>
      </header>

      {/* Toggle Buttons */}
      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => setView("table")}
          className={`px-6 py-2 rounded-lg font-semibold shadow ${
            view === "table"
              ? "bg-blue-600 text-white"
              : "bg-white border border-blue-600 text-blue-600"
          }`}
        >
          Table View
        </button>
        <button
          onClick={() => setView("card")}
          className={`px-6 py-2 rounded-lg font-semibold shadow ${
            view === "card"
              ? "bg-indigo-600 text-white"
              : "bg-white border border-indigo-600 text-indigo-600"
          }`}
        >
          Card View
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded relative shadow-md mb-6">
          <strong className="font-bold">Error:</strong>
          <span className="block sm:inline ml-2">{error}</span>
        </div>
      )}

      {/* Show data only if view selected and users fetched */}
      {view && users.length > 0 && <UserList users={users} view={view} />}
    </div>
  );
}

export default App;






































// import { useEffect, useState } from "react";
// import CardList from "./components/CardList";
// import TableList from "./components/TableList";
// import { User } from "./types/User";

// function App() {
//   const [users, setUsers] = useState<User[]>([]);
//   const [error, setError] = useState<string>("");

//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const res = await fetch("http://localhost:4001/api/users");
//         if (!res.ok) {
//           throw new Error("Failed to fetch users");
//         }
//         const data = await res.json();
//         setUsers(data);
//       } catch (err: any) {
//         console.error("Error fetching users:", err);
//         setError(err.message || "Unknown error");
//       }
//     };

//     fetchUsers();
//   }, []);

//   return (
//     <div className="min-h-screen px-6 py-10 bg-gradient-to-br from-gray-100 via-white to-gray-100 font-sans">
//       {/* Header */}
//       <header className="text-center mb-12">
//         <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-6 rounded-lg shadow-lg inline-block">
//           User Management Dashboard
//         </h1>
//         <p className="text-gray-600 mt-3 text-lg">
//           Easily view and manage your users
//         </p>
//       </header>

//       {/* Error Message */}
//       {error && (
//         <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded relative shadow-md mb-6">
//           <strong className="font-bold">Error:</strong>
//           <span className="block sm:inline ml-2">{error}</span>
//         </div>
//       )}

//       {/* Card View */}
//       <section className="mb-16">
//         <h2 className="text-3xl font-semibold text-blue-800 mb-6 border-b pb-2 border-blue-300">
//           👤 Card View
//         </h2>
//         <CardList users={users} />
//       </section>

//       {/* Table View */}
//       <section>
//         <h2 className="text-3xl font-semibold text-indigo-800 mb-6 border-b pb-2 border-indigo-300">
//           📋 Table View
//         </h2>
//         <TableList users={users} />
//       </section>
//     </div>
//   );
// }

// export default App;
