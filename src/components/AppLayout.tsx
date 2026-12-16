import type { ReactNode } from 'react'

function AppLayout({ children }: { children: ReactNode }) {
    return (
        <div className="app">
            {children}
        </div>
    )
}


export default AppLayout