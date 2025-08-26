import { Outlet } from "react-router";
import {
  House,
  ChartNoAxesCombined,
  MoveLeft,
  ArrowLeft,
  Grid2x2Plus,
  Map,
  ChartColumn,
  Share2,
  Users,
  UserCog,
  LandPlot,
  MessageSquare,
  Settings,
  LogOut,
  Bell,
  User,
  ChevronDown,
} from "lucide-react";

export default function GlobalLayout() {
  return (
    <main className=" h-screen flex">
      <div className="flex  w-50 flex-col bg-gradient-to-l from-blue-50/80 via-white/80 to-blue-100/80 gap-3">
        <div className="bg-gradient-to-l from-blue-50/80 via-white/80 to-blue-100/80 h-15 flex p-3 gap-4">
          <div className="bg-gradient-to-b from-blue-50 to-blue-800 w-9 rounded-2xl p-1 ">
            <ChartNoAxesCombined />
          </div>
          <div>
            <div className="font-bold text-blue-950">MINISTERE </div>
            <div className="text-blue-600 text-xs italic">DU BUDGET</div>
          </div>
          <div className="bg-white shadow-2xs rounded-2xl text-blue-500 p-1">
            <ArrowLeft />
          </div>
        </div>

        <aside className="   p-4 bg-white flex-1 ">
          <nav className="">
            <div className="flex rounded hover:bg-blue-100 p-1 mb-2">
              {" "}
              <House className="w-4 " />
              <div>
                {" "}
                <a href="" className=" p-1 text-xs ">
                  {" "}
                  Accueil
                </a>
              </div>{" "}
            </div>

            <div className="flex rounded  hover:bg-blue-100 p-1 mb-2">
              {" "}
              <Grid2x2Plus className="w-4" />{" "}
              <div>
                <a href="" className=" p-1 text-xs">
                  {" "}
                  Tableau de bord
                </a>
              </div>
            </div>
            <div className=" flex rounded  hover:bg-blue-100 p-1 mb-2">
              {" "}
              <Map className="w-4" />
              <div>
                <a href="" className="  p-1 text-xs">
                  {" "}
                  Cartographie
                </a>
              </div>
            </div>
            <div className=" flex rounded  hover:bg-blue-100 p-1 mb-2">
              {" "}
              <ChartColumn className="w-4" />
              <div>
                <a href="" className="p-1 text-xs">
                  {" "}
                  Financier
                </a>
              </div>
            </div>
            <div className=" flex rounded  hover:bg-blue-100 p-1 mb-2">
              {" "}
              <LandPlot className="w-4" />
              <div>
                <a href="" className="p-1 text-xs">
                  {" "}
                  Foncier
                </a>
              </div>
            </div>
            <div className=" flex rounded  hover:bg-blue-100 p-1 mb-2">
              {" "}
              <Share2 className="w-4" />
              <div>
                <a href="" className="p-1 text-xs">
                  {" "}
                  Intéropérabilité
                </a>
              </div>
            </div>
            <div className=" flex rounded  hover:bg-blue-100 p-1 mb-2">
              {" "}
              <Users className="w-4" />
              <div>
                <a href="" className="p-1 text-xs">
                  {" "}
                  Propriétaire / Concessionnaire
                </a>
              </div>
            </div>
            <div className=" flex rounded  hover:bg-blue-100 p-1 mb-2">
              {" "}
              <UserCog className="w-4" />
              <div>
                <a href="" className="p-1 text-xs">
                  {" "}
                  Utilisateurs et gestion roles
                </a>
              </div>
            </div>
            
          </nav>
        </aside>

        <div className="bg-white h-30 ">
          <nav className="flex flex-col p-4 h-30 gap-1 ">
            <div className="flex rounded  hover:bg-blue-100 p-1">
              {" "}
              <MessageSquare className="w-4" />{" "}
              <div>
                <a href="" className="text-xs p-1">
                  Message
                </a>
              </div>
            </div>
            <div className="flex rounded  hover:bg-blue-100 p-1">
              {" "}
              <Settings className="w-4" />{" "}
              <div>
                <a href="" className="text-xs p-1">
                  Paramétres
                </a>
              </div>
            </div>
            <div className="flex rounded  hover:bg-blue-100 p-1">
              {" "}
              <LogOut className="w-4 text-red-500" />{" "}
              <div>
                <a href="" className="text-xs p-1 text-red-500">
                  Deconnexion
                </a>
              </div>
            </div>
          </nav>
          {/*    <div className=" flex justify-center">
                    <div className="bg-blue-200 w-30 text-center text-xs p-1 rounded-2xl">version 1.0.0</div>
                </div> */}
        </div>
      </div>
      <div className="flex flex-col bg-gray-100 flex-1">
        <header className="bg-gradient-to-l from-blue-50/80 via-white/80 to-blue-100/80 p-1 font-bold text-blue-950 flex justify-between">
          <div className="flex items-center">Tableau de bord</div>
          <div className="flex gap-4">
            <div className="flex items-center">
              <div className="rounded-2xl bg-white w-10 h-8 items-center flex justify-center">
                <Bell className="text-blue-500 w-5" />
              </div>
            </div>
            <div className="flex bg-white rounded gap-1 p-1">
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-2xl bg-gradient-to-b from-blue-50 to-blue-800 flex justify-center items-center">
                  <User className="w-4 text-white" />
                </div>
              </div>
              <div>
                <div className="text-blue-800 text-sm">John Doe</div>{" "}
                <div className="text-blue-400 text-xs">joe.doe@email.com</div>
              </div>
              <div className="flex items-center">
                <ChevronDown className="text-blue-500" />
              </div>
            </div>
          </div>
        </header>
        <div className="flex-1 px-10 pt-10 ">
          <Outlet />
        </div>
        <footer className="p-2 bg-gradient-to-l from-blue-50/80 via-white/80 to-blue-100/80 text-center">
          &copy; 2025 Mon Application
        </footer>
      </div>
    </main>
  );
}
