function LaunchList({
    launches,
    launchpads,
    selectedLaunchpadId,
    onLaunchpadChange,
    onLaunchHover,
    onLaunchLeave,
}) {
    return (
        <aside className="aside" id="launchesContainer">
            <h3>Launches</h3>
            <label className="launchpad-filter">
                <span>Filter by launchpad</span>
                <select
                    value={selectedLaunchpadId}
                    onChange={event => onLaunchpadChange(event.target.value)}
                >
                    <option value="">All launchpads</option>
                    {launchpads.map(launchpad => (
                        <option key={launchpad.id} value={launchpad.id}>
                            {launchpad.name}
                        </option>
                    ))}
                </select>
            </label>
            <div id="listContainer">
                <ul className="launch-list">
                    {launches.map(launch => (
                        <li key={launch.id}>
                            <div
                                className="launch-item"
                                onMouseEnter={() => onLaunchHover(launch)}
                                onMouseLeave={onLaunchLeave}
                            >
                                {launch.name}
                            </div>
                        </li>
                    ))}
                    {launches.length === 0 && selectedLaunchpadId && (
                        <li>No launches for this launchpad.</li>
                    )}
                </ul>
            </div>
        </aside>
    )
}

export { LaunchList }
