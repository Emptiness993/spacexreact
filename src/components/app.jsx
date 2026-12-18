import { LaunchList } from "./launchList";
import { Map } from "./map";
import { useEffect, useState } from "react";
import { SpaceX } from "../api/spacex";

function App() {
    const [launches, setLaunches] = useState([]); //масс запуск
    const [launchpads, setLaunchpads] = useState([]); //масс площадок
    const [hoveredLaunch, setHoveredLaunch] = useState(null); 

    useEffect(() => {
        const spacex = new SpaceX();
        Promise.all([spacex.launches(), spacex.launchpads()])
            .then(([launchesData, launchpadsData]) => {
                setLaunches(launchesData);
                setLaunchpads(launchpadsData);
            });
    }, []); // выполняются один раз

    // Фильтрация площадок (#useMemo)
    const listedLaunchpads = launchpads.filter(launchpad =>
        launches.some(launch => String(launch.launchpad) === String(launchpad.id))
    );

    return (
        <main className="main"> 
            <section className="launches">
                <LaunchList
                    launches={launches} // данные о запусках
                    onLaunchHover={setHoveredLaunch} 
                    onLaunchLeave={() => setHoveredLaunch(null)} 
                />
            </section>
            <Map
                launchpads={listedLaunchpads} // данные о площадках
                activeLaunchpadId={hoveredLaunch?.launchpad} // ID активной площадки
            />
        </main>
    );
}

export { App };