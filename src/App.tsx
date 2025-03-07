import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import TransactionsList from "./pages/TransactionsList/TransactionsList";
import TransactionDetails from "./pages/TransactionDetails/TransactionDetails";
import { UserProvider } from "./context/UserContext";

function App() {
    return (
        <UserProvider>
            <Router>
                <Routes>
                    <Route path="/" element={<TransactionsList />} />
                    <Route path="/transaction/:id" element={<TransactionDetails />} />
                </Routes>
            </Router>
        </UserProvider>
    );
}

export default App;
