import {Outlet} from "react-router-dom";

import { Navbar } from "../components/layout/Navbar";

export default function MainLayout(){
    return (
        <>
        
            <Navbar />
            <main className="mx-auto max-w-6xl px-6 py-8 mt-14">
                 <Outlet />
            </main>
           
        </>
    )}