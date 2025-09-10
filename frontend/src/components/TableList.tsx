// import { User } from "../types/User";

// interface Props {
//   users: User[];
// }

// export default function TableList({ users }: Props) {
//   return (
//     <div className="overflow-x-auto">
//       <table className="min-w-full border text-sm text-left">
//         <thead className="bg-gray-100">
//           <tr>
//             <th className="px-4 py-2 border">ID</th>
//             <th className="px-4 py-2 border">Name</th>
//             <th className="px-4 py-2 border">Email</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map((user) => (
//             <tr key={user.id} className="hover:bg-gray-50">
//               <td className="px-4 py-2 border">{user.id}</td>
//               <td className="px-4 py-2 border">{user.name}</td>
//               <td className="px-4 py-2 border">{user.email}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }
