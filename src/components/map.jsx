import * as d3 from "d3";
import Geo from "../geo.json";
import { useRef, useEffect } from "react";

const width = 1000;
const height = 600;
const projection = d3.geoMercator()
    .scale(70)
    .center([0, 20])
    .translate([width / 2, height / 2]);

function Map({ launchpads, activeLaunchpadId }) {
    const containerRef = useRef(null);

    useEffect(() => { //рисует карту 
        const svg = d3.select(containerRef.current).append("svg")
            .attr("width", width)
            .attr("height", height);

        svg.selectAll("path") // контуры стран
            .data(Geo.features)
            .enter()
            .append("path")
            .attr("class", "topo")
            .attr("d", d3.geoPath().projection(projection));

        svg.append("g").attr("class", "launchpads");

        return () => svg.remove();
    }, []); // ОДИН РАЗ!

    useEffect(() => { // точки рисуем, обновляем
        const valid = launchpads.filter(lp =>
            lp.latitude != null && lp.latitude !== "" &&
            lp.longitude != null && lp.longitude !== "" &&
            Number.isFinite(Number(lp.latitude)) &&
            Number.isFinite(Number(lp.longitude))
        );

        const circles = d3.select(containerRef.current) 
            .select(".launchpads")
            .selectAll("circle")
            .data(valid, lp => String(lp.id));

        circles.exit().remove();

        circles.enter()
            .append("circle")
            .attr("class", "launchpad-dot")
            .merge(circles)
            .attr("cx", lp => projection([+lp.longitude, +lp.latitude])[0])
            .attr("cy", lp => projection([+lp.longitude, +lp.latitude])[1])
            .attr("r", lp => String(lp.id) === String(activeLaunchpadId) ? 10 : 6)
            .classed("launchpad--highlighted", lp => String(lp.id) === String(activeLaunchpadId));
    }, [launchpads, activeLaunchpadId]);

    return <div className="mapContainer" ref={containerRef} />;
}

export { Map };