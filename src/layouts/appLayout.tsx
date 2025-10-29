// Update Layout.tsx to accept and handle logout (add to Topbar or Sidebar as needed)

import { Outlet } from 'react-router';

const Layout = () => {
    return (
        // <div className="flex h-screen bg-[var(--leadway-mainBackground)]">
        //     <Sidebar currentPath={currentPath} onNavigate={onNavigate} />
        //     <div className="flex-1 flex flex-col overflow-hidden">
        //         <Topbar title={pageTitle} /> {/* Pass to Topbar */}
        //         <main className="flex-1 overflow-y-auto p-6">
        //             <Outlet />
        //         </main>
        //     </div>
        // </div>
        <main className="flex-1 overflow-y-auto p-6">
            <Outlet />
        </main>
    );
}

const AppLayout = () => {

    return (
        // <SnackbarProvider>
        //     <Layout />
        // </SnackbarProvider>

        <Layout />
    )
}

export default AppLayout;