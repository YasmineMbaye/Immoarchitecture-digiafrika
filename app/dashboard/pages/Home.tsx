import type { Route } from "./+types/Home";
import {
  Activity,
  Map,
  TrendingUp,
  House,
  Users,
  NotepadText,
} from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Accueil" },
    { name: "description", content: "Bienvenu sur votre compte DIGIMMO " },
  ];
}

export default function Home() {
  return (
    <div>
      <div className="bg-gradient-to-tr from-blue-500 to-violet-900  rounded-2xl p-6 mb-4">
        <div className="font-bold text-white text-2xl ">
          Bienvenue, John Doe 😊!{" "}
        </div>
        <div className="text-white text-sm">
          Gérez efficacement vos titres fonciers et suiveztoutes vos activités
          en temps réel. <br />
          Accédez rapidement a toutes les fonctionnalités depuis votre page
          d'Accueil.
        </div>
      </div>

      <div className="flex flex-col h-80 space-y-2">
        <div className="flex gap-3 flex-1">
          <div className="bg-white rounded-xl px-4 py-4 flex-1">
            {" "}
            <div className="flex gap-4 mb-4">
              {" "}
              <div className="bg-blue-700 px-3 py-1 rounded">
                <Activity className="w-4 text-white" />
              </div>{" "}
              <div className="font-bold flex items-center">Tableau de bord</div>
            </div>{" "}
            <div className="text-xs">
              Visualisez les indicateurs clés et les statistiques
            </div>
          </div>
          <div className="bg-white rounded-xl px-4 py-4 flex-1">
            {" "}
            <div className="flex gap-4 mb-4">
              {" "}
              <div className="bg-green-500 px-3 py-1 rounded">
                <Map className="w-4 text-white" />
              </div>{" "}
              <div className="font-bold flex items-center">Cartographie</div>
            </div>{" "}
            <div className="text-xs">
              Accédez a la carte interactive de Djibouti
            </div>
          </div>
          <div className="bg-white rounded-xl px-4 py-4 flex-1">
            {" "}
            <div className="flex gap-4 mb-4">
              {" "}
              <div className="bg-orange-400 px-3 py-1 rounded">
                <TrendingUp className="w-4 text-white" />
              </div>{" "}
              <div className="font-bold flex items-center">Financier</div>
            </div>{" "}
            <div className="text-xs">
              Gérez les aspects financiers et la facturation
            </div>
          </div>
        </div>

        <div className="flex gap-3 flex-1">
          <div className="bg-white rounded-xl px-4 py-4 flex-1">
            {" "}
            <div className="flex gap-4 mb-4">
              {" "}
              <div className="bg-blue-700 px-3 py-1 rounded">
                <House className="w-4 text-white" />
              </div>{" "}
              <div className="font-bold flex items-center">Foncier</div>
            </div>{" "}
            <div className="text-xs">
              Visualisez les indicateurs clés et les statistiques
            </div>
          </div>
          <div className="bg-white rounded-xl px-4 py-4 flex-1">
            {" "}
            <div className="flex gap-4 mb-4">
              {" "}
              <div className="bg-rose-400 px-3 py-1 rounded">
                <Users className="w-4 text-white" />
              </div>{" "}
              <div className="font-bold flex items-center">
                Propriétaire/Concessionnaire
              </div>
            </div>{" "}
            <div className="text-xs">
              Gestion des propriétaires et concessionnaires
            </div>
          </div>
          <div className="bg-white rounded-xl px-4 py-4 flex-1">
            {" "}
            <div className="flex gap-4 mb-4">
              {" "}
              <div className="bg-purple-600 px-3 py-1 rounded">
                <NotepadText className="w-4 text-white" />
              </div>{" "}
              <div className="font-bold flex items-center">
                Intéropérabilité
              </div>
            </div>{" "}
            <div className="text-xs">
              Gérez les échanges de données entre systémes
            </div>
          </div>
        </div>

        <div className="flex gap-3 flex-1">
          <div className="bg-white rounded-xl px-4 py-4 flex-1">
            {" "}
            <div className="flex gap-4 mb-4">
              {" "}
              <div className=" flex items-center text-xs">Titres fonciers</div>
            </div>{" "}
            <div className="text-xs"></div>
          </div>
          <div className="bg-white rounded-xl px-4 py-4 flex-1">
            {" "}
            <div className="flex gap-4 mb-4">
              {" "}
              <div className="flex items-center text-xs">Propriétaires</div>
            </div>{" "}
            <div className="text-xs"></div>
          </div>
          <div className="bg-white rounded-xl px-4 py-4 flex-1">
            {" "}
            <div className="flex gap-4 mb-4">
              {" "}
              <div className="flex items-center text-xs">Revenus Mensuels</div>
            </div>{" "}
            <div className="text-xs"></div>
          </div>
          <div className="bg-white rounded-xl px-4 py-4 flex-1">
            {" "}
            <div className="flex gap-4 mb-4">
              {" "}
              <div className="flex items-center text-xs">Demande en cours</div>
            </div>{" "}
            <div className="text-xs"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
