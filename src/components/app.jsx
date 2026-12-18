import { LaunchList } from "./launchList";
import { Map } from "./map";
import { useEffect, useState } from "react";
import { SpaceX } from "../api/spacex";

function App() {
    const [launches, setLaunches] = useState([]); //масс запуск
    const [launchpads, setLaunchpads] = useState([]); //масс площадок
    const [hoveredLaunch, setHoveredLaunch] = useState(null); 
    const [selectedLaunchpadId, setSelectedLaunchpadId] = useState("");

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
    const filteredLaunches = selectedLaunchpadId
        ? launches.filter(launch =>
            launch.launchpad != null &&
            String(launch.launchpad) === selectedLaunchpadId
        )
        : launches;

    return (
        <main className="main"> 
            <section className="launches">
                <LaunchList
                    launches={filteredLaunches} // данные о запусках
                    launchpads={listedLaunchpads}
                    selectedLaunchpadId={selectedLaunchpadId}
                    onLaunchpadChange={setSelectedLaunchpadId}
                    onLaunchHover={setHoveredLaunch} 
                    onLaunchLeave={() => setHoveredLaunch(null)} 
                />
            </section>
            <Map
                launchpads={listedLaunchpads} // данные о площадках
                activeLaunchpadId={hoveredLaunch?.launchpad ?? selectedLaunchpadId} // ID активной площадки
            />
        </main>
    );
}

export { App };