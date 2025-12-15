import { Container, CssBaseline } from "@mui/material";
import NavBar from "./app/layout/NavBar";
import { useState } from "react";
import AssetForm from "./features/assets/form/AssetForm";
import AssetDashboard from "./features/assets/dashboard/AssetDashboard";

function App() {
  const [view, setView] = useState<'dashboard' | 'create'>('dashboard');  
  return (
    <>
      <CssBaseline /> {/* Normalizes CSS */}
      <NavBar />
      <Container style={{ marginTop: '2em' }}>
        {view === 'dashboard' && (<AssetDashboard openCreateForm={()=> setView('create')} />)}
        {view === 'create' && (
          <>
          {/* Pass a way to go back (simple button for now) */}
             <button onClick={() => setView('dashboard')} style={{marginBottom: 20}}>Back to List</button>
             <AssetForm />
             </>
        )}
      </Container>
    </>
  );
}

export default App;