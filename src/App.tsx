
import Header from "./Components/Header";
import TableContainer from "./Components/TableContainer";

export default function App() {


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-950 py-8 px-4">
      {/* Header */}
      <Header />

      {/* Table Container */}
      <TableContainer />
    </div>
  );
}