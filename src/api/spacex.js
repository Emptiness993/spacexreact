class SpaceX {
  constructor() {
    this.baseUrl = "https://ll.thespacedevs.com/2.3.0/";
    this.cache = new Map();
  }

  async #fetchWithCache(url) {
    if (this.cache.has(url)) {
      return this.cache.get(url);
    }
    await new Promise((resolve) => setTimeout(resolve, 300));

    const response = await fetch(url);
    if (!response.ok) throw new Error(`API Error: ${response.status}`);

    const data = await response.json();
    this.cache.set(url, data);
    return data;
  }

  async launches() {
    const data = await this.#fetchWithCache(
      `${this.baseUrl}launches/?limit=100&ordering=-net`,
    );

    return data.results.map((launch) => ({
      ...launch,
      launchpad:
        launch.pad?.id ?? (typeof launch.pad === "string" ? launch.pad : null),
    }));
  }

  async launchpads() {
    const data = await this.#fetchWithCache(`${this.baseUrl}pads/?limit=100`);
    return data.results;
  }
}
export { SpaceX };
